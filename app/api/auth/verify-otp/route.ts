import { NextRequest, NextResponse } from 'next/server';
import { otpSchema } from '@/lib/validations/auth';
import { verifyOTP } from '@/lib/utils/otp';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, otp } = body;

    // Validate OTP format
    otpSchema.parse({ otp });

    // Verify OTP from Redis
    const result = await verifyOTP(email, otp);

    if (!result.success) {
      return NextResponse.json(
        { error: result.message },
        { status: 400 }
      );
    }

    // TODO: Create user session/JWT token here
    // TODO: Store user in database if registration
    
    // For now, return success
    return NextResponse.json({
      success: true,
      message: result.message,
      // Add your JWT token or session ID here
      // token: generateJWTToken(email)
    });

  } catch (error: any) {
    console.error('Verify OTP error:', error);

    // Handle Zod validation errors
    if (error.errors) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to verify OTP. Please try again.' },
      { status: 500 }
    );
  }
}