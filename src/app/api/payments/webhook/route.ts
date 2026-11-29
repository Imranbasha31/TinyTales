import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import Product from '@/models/Product';
import crypto from 'crypto';
import { sendEmail, getPaymentConfirmationEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('x-razorpay-signature');

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing signature' },
        { status: 400 }
      );
    }

    // Safely get webhook secret
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!webhookSecret) {
      console.error('RAZORPAY_WEBHOOK_SECRET not configured');
      return NextResponse.json(
        { error: 'Webhook not configured' },
        { status: 500 }
      );
    }

    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(body)
      .digest('hex');

    // Use timing-safe comparison to prevent timing attacks
    if (signature.length !== expectedSignature.length || 
        !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))) {
      return NextResponse.json(
        { error: 'Invalid webhook signature' },
        { status: 400 }
      );
    }

    const event = JSON.parse(body);

    await connectDB();

    switch (event.event) {
      case 'payment.captured': {
        const payment = event.payload.payment.entity;
        const orderId = payment.notes?.orderId;

        if (orderId) {
          const order = await Order.findById(orderId);
          if (order && order.paymentStatus !== 'paid') {
            order.paymentStatus = 'paid';
            order.paymentReference = payment.id;
            order.orderStatus = 'confirmed';
            await order.save();

            for (const item of order.items) {
              const product = await Product.findById(item.productId);
              if (product) {
                product.stock = Math.max(0, product.stock - item.quantity);
                await product.save();
              }
            }

            // Send payment confirmation email
            const populatedOrder = await Order.findById(orderId).populate('userId').lean();
              if (populatedOrder?.userId?.email) {
                await sendEmail({
                  to: populatedOrder.userId.email,
                  subject: `Payment Confirmed - ${order.orderNumber}`,
                  html: getPaymentConfirmationEmail(order.orderNumber, `${process.env.NEXTAUTH_URL}/account/orders/${order._id}`),
                });
              }
            }
          }
        break;
      }

      case 'payment.failed': {
        const payment = event.payload.payment.entity;
        const orderId = payment.notes?.orderId;

        if (orderId) {
          const order = await Order.findById(orderId);
          if (order && order.paymentStatus === 'pending') {
            order.paymentStatus = 'failed';
            await order.save();
          }
        }
        break;
      }

      case 'order.paid': {
        const orderEntity = event.payload.order.entity;
        const orderId = orderEntity.notes?.orderId;

        if (orderId) {
          const order = await Order.findById(orderId);
          if (order && order.paymentStatus !== 'paid') {
            order.paymentStatus = 'paid';
            order.paymentReference = orderEntity.id;
            order.orderStatus = 'confirmed';
            await order.save();
          }
        }
        break;
      }

      case 'refund.processed': {
        const refund = event.payload.refund.entity;
        const orderId = refund.notes?.orderId;

        if (orderId) {
          const order = await Order.findById(orderId);
          if (order) {
            order.paymentStatus = 'refunded';
            order.orderStatus = 'refunded';
            await order.save();
          }
        }
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}