import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import Product from '@/models/Product';
import { verifyPaymentSignature } from '@/lib/razorpay';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { sendEmail, getPaymentConfirmationEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = await request.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !orderId) {
      return NextResponse.json(
        { error: 'Missing payment details' },
        { status: 400 }
      );
    }

    const isValidSignature = verifyPaymentSignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    if (!isValidSignature) {
      return NextResponse.json(
        { error: 'Invalid payment signature' },
        { status: 400 }
      );
    }

    await connectDB();

    const order = await Order.findById(orderId);

    if (!order) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      );
    }

    if (order.paymentReference !== razorpay_order_id) {
      return NextResponse.json(
        { error: 'Order reference mismatch' },
        { status: 400 }
      );
    }

    if (order.paymentStatus === 'paid') {
      return NextResponse.json({ message: 'Payment already verified' });
    }

    order.paymentStatus = 'paid';
    order.paymentReference = razorpay_payment_id;
    order.orderStatus = 'confirmed';
    await order.save();

    for (const item of order.items) {
      const product = await Product.findById(item.productId);
      if (product) {
        product.stock = Math.max(0, product.stock - item.quantity);
        await product.save();
      }
    }

    const populatedOrder = await Order.findById(orderId).populate('userId').lean();

    if (populatedOrder?.userId?.email) {
      await sendEmail({
        to: populatedOrder.userId.email,
        subject: `Payment Confirmed - ${order.orderNumber}`,
        html: getPaymentConfirmationEmail(order.orderNumber, `${process.env.NEXTAUTH_URL}/account/orders/${order._id}`),
      });
    }

    return NextResponse.json({ message: 'Payment verified successfully' });
  } catch (error) {
    console.error('Verify payment error:', error);
    return NextResponse.json(
      { error: 'Payment verification failed' },
      { status: 500 }
    );
  }
}