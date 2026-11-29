import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { forgotPasswordSchema } from '@/lib/validations';
import { sendEmail, getPasswordResetEmail } from '@/lib/email';
import jwt from 'jsonwebtoken';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = forgotPasswordSchema.parse(body);

    await connectDB();

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return NextResponse.json(
        { message: 'If the email exists, a reset link will be sent' },
        { status: 200 }
      );
    }

    const resetToken = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.AUTH_SECRET!,
      { expiresIn: '1h' }
    );

    const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${resetToken}`;
    await sendEmail({
      to: user.email,
      subject: 'Reset Your TinyTales Password',
      html: getPasswordResetEmail(`${process.env.NEXTAUTH_URL}/reset-password?token=${resetToken}`),
    });

    return NextResponse.json(
      { message: 'If the email exists, a reset link will be sent' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}