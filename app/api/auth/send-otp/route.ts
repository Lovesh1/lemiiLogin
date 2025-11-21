// app/api/auth/send-otp/route.ts
// API endpoint to send OTP

import { NextRequest, NextResponse } from 'next/server';
import { loginSchema, registerSchema } from '@/lib/validations/auth';
import { generateOTP, storeOTP, checkRateLimit } from '@/lib/utils/otp';
import { sendOTPEmail } from '@/lib/services/emailService';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, type, username } = body;

    // Validate input based on type
    if (type === 'register') {
      registerSchema.parse({ email, username });
    } else {
      loginSchema.parse({ email });
    }

    // Check rate limiting
    const rateLimitCheck = await checkRateLimit(email);
    if (!rateLimitCheck.allowed) {
      return NextResponse.json(
        { error: rateLimitCheck.message },
        { status: 429 }
      );
    }

    // Generate OTP
    const otp = generateOTP();

    // Store OTP in Redis
    const stored = await storeOTP(email, otp);
    if (!stored) {
      return NextResponse.json(
        { error: 'Failed to store OTP. Please try again.' },
        { status: 500 }
      );
    }
    await sendOTPEmail(email, otp);

    return NextResponse.json({
      success: true,
      message: 'OTP sent successfully',
      remainingRequests: rateLimitCheck.message
    });

  } catch (error: any) {
    console.error('Send OTP error:', error);

    // Handle Zod validation errors
    if (error.errors) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to send OTP. Please try again.' },
      { status: 500 }
    );
  }
}