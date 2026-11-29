import mongoose from 'mongoose';
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import Cart from '@/models/Cart';
import Product from '@/models/Product';
import Coupon from '@/models/Coupon';
import { orderCreateSchema } from '@/lib/validations';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { sendEmail, getOrderConfirmationEmail } from '@/lib/email';
import { generateIdempotencyKey } from '@/lib/razorpay';

function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `TT-${timestamp}-${random}`;
}

function calculateShipping(subtotal: number): number {
  const FREE_SHIPPING_THRESHOLD = 999;
  const STANDARD_SHIPPING = 50;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
}

function calculateTax(subtotal: number): number {
  const TAX_RATE = 0.18;
  return Math.round(subtotal * TAX_RATE);
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    await connectDB();

    const orders = await Order.find({ userId: session.user.id })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(orders);
  } catch (error) {
    console.error('Get orders error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validatedData = orderCreateSchema.parse(body);

    await connectDB();

    // Check for idempotency key to prevent duplicate orders
    const idempotencyKey = request.headers.get('x-idempotency-key');
    if (idempotencyKey) {
      const existingOrder = await Order.findOne({ idempotencyKey }).lean();
      if (existingOrder) {
        return NextResponse.json({
          orderId: existingOrder._id,
          orderNumber: existingOrder.orderNumber,
          totalAmount: existingOrder.totalAmount,
          paymentMethod: existingOrder.paymentMethod,
          duplicate: true,
        });
      }
    }

    // Use MongoDB session for transaction
    const dbSession = await mongoose.startSession();
    dbSession.startTransaction();

    try {
      const cart = await Cart.findOne({ userId: session.user.id }).populate('items.productId').session(dbSession);
      if (!cart || cart.items.length === 0) {
        await dbSession.abortTransaction();
        return NextResponse.json(
          { error: 'Cart is empty' },
          { status: 400 }
        );
      }

      // Validate stock availability within transaction
      for (const item of cart.items) {
        const product = await Product.findById(item.productId._id).session(dbSession);
        if (!product || !product.isActive) {
          await dbSession.abortTransaction();
          return NextResponse.json(
            { error: `Product ${item.productId.name} is no longer available` },
            { status: 400 }
          );
        }
        if (product.stock < item.quantity) {
          await dbSession.abortTransaction();
          return NextResponse.json(
            { error: `Insufficient stock for ${product.name}` },
            { status: 400 }
          );
        }
      }

      let couponDiscount = 0;
      let couponCode: string | undefined;

      if (validatedData.couponCode) {
        const coupon = await Coupon.findOne({
          code: validatedData.couponCode.toUpperCase(),
          isActive: true,
          expiryDate: { $gt: new Date() },
        }).session(dbSession);

        if (coupon && coupon.usedCount < coupon.usageLimit) {
          const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
          if (subtotal >= coupon.minimumOrder) {
            if (coupon.discountType === 'percentage') {
              couponDiscount = Math.round(subtotal * (coupon.discountValue / 100));
              if (coupon.maximumDiscount && couponDiscount > coupon.maximumDiscount) {
                couponDiscount = coupon.maximumDiscount;
              }
            } else {
              couponDiscount = coupon.discountValue;
            }
            couponCode = coupon.code;
          }
        }
      }

      const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const shippingCharge = calculateShipping(subtotal);
      const discountAmount = couponCode ? couponDiscount : 0;
      const taxableAmount = subtotal - discountAmount;
      const tax = calculateTax(taxableAmount);
      const totalAmount = taxableAmount + shippingCharge + tax;

      const orderItems = cart.items.map((item: any) => ({
        productId: item.productId._id,
        name: item.productId.name,
        slug: item.productId.slug,
        image: item.productId.images[0]?.url || '',
        price: item.price,
        originalPrice: item.productId.originalPrice,
        discount: item.productId.discount,
        quantity: item.quantity,
        variant: item.variant,
      }));

      // Generate idempotency key if not provided
      const idempotencyKey = request.headers.get('x-idempotency-key') || 
        generateIdempotencyKey(session.user.id, Date.now().toString());

      const order = new Order({
        orderNumber: generateOrderNumber(),
        userId: session.user.id,
        items: orderItems,
        shippingAddress: validatedData.shippingAddress,
        billingAddress: validatedData.billingAddress,
        subtotal,
        discount: couponCode ? couponDiscount : 0,
        shippingCharge,
        tax,
        totalAmount,
        paymentMethod: validatedData.paymentMethod,
        paymentStatus: validatedData.paymentMethod === 'cod' ? 'pending' : 'pending',
        orderStatus: 'pending',
        couponCode: validatedData.couponCode,
        couponDiscount: couponCode ? couponDiscount : 0,
        idempotencyKey,
      });

      await order.save({ session: dbSession });

      // Atomically decrement stock
      for (const item of cart.items) {
        const product = await Product.findByIdAndUpdate(
          item.productId._id,
          { $inc: { stock: -item.quantity } },
          { session: dbSession, new: true }
        );

        if (!product || product.stock < 0) {
          await dbSession.abortTransaction();
          return NextResponse.json(
            { error: `Insufficient stock for product` },
            { status: 400 }
          );
        }
      }

      // Update coupon usage count
      if (couponCode) {
        await Coupon.findOneAndUpdate(
          { code: couponCode },
          { $inc: { usedCount: 1 } },
          { session: dbSession }
        );
      }

      // Clear cart
      await Cart.findOneAndDelete({ userId: session.user.id }).session(dbSession);

      await dbSession.commitTransaction();

      // Send confirmation email (outside transaction)
      await sendEmail({
        to: session.user.email!,
        subject: `Order Confirmed - ${order.orderNumber}`,
        html: getOrderConfirmationEmail(order.orderNumber, `${process.env.NEXTAUTH_URL}/account/orders/${order._id}`),
      });

      return NextResponse.json({
        orderId: order._id,
        orderNumber: order.orderNumber,
        totalAmount: order.totalAmount,
        paymentMethod: order.paymentMethod,
      });
    } catch (error) {
      await dbSession.abortTransaction();
      console.error('Create order error:', error);
      if (error instanceof Error && error.name === 'ZodError') {
        return NextResponse.json(
          { error: 'Validation failed', details: error },
          { status: 400 }
        );
      }
      return NextResponse.json(
        { error: 'Failed to create order' },
        { status: 500 }
      );
    } finally {
      await dbSession.endSession();
    }
  } catch (error) {
    console.error('Order POST error:', error);
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    );
  }
}

