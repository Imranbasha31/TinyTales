import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Coupon from '@/models/Coupon';
import { couponCreateSchema } from '@/lib/validations';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const coupons = await Coupon.find().sort({ createdAt: -1 }).lean();

    return NextResponse.json(coupons);
  } catch (error) {
    console.error('Get coupons error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch coupons' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = couponCreateSchema.parse(body);

    await connectDB();

    const existingCoupon = await Coupon.findOne({ code: validatedData.code });
    if (existingCoupon) {
      return NextResponse.json(
        { error: 'Coupon with this code already exists' },
        { status: 400 }
      );
    }

    const coupon = new Coupon({
      ...validatedData,
      expiryDate: new Date(validatedData.expiryDate),
    });

    await coupon.save();

    return NextResponse.json(coupon, { status: 201 });
  } catch (error) {
    console.error('Create coupon error:', error);
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to create coupon' },
      { status: 500 }
    );
  }
}