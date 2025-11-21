'use client';

import React, { useState, useEffect } from 'react';
import { Lock } from 'lucide-react';
import { InputField } from './InputField';
import { SubmitButton } from '../ui/Button';
import { otpSchema } from '@/lib/validations/auth';
import { useResponsiveScale } from '@/lib/hooks/useResponsiveScale';

interface OTPVerificationProps {
  email: string;
  onSuccess: () => void;
  onBack: () => void;
}

export const OTPVerification: React.FC<OTPVerificationProps> = ({
  email,
  onSuccess,
  onBack,
}) => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const scale = useResponsiveScale();

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleSubmit = async () => {
    try {
      // Validate with Zod
      otpSchema.parse({ otp });
      setError('');
      
      setLoading(true);
      
      // Call API to verify OTP
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      
      if (!response.ok) throw new Error('Invalid OTP');
      
      setLoading(false);
      onSuccess();
    } catch (error: any) {
      setLoading(false);
      if (error.errors) {
        setError(error.errors[0].message);
      } else {
        setError('Invalid OTP. Please try again.');
      }
    }
  };

  const handleResend = async () => {
    setCanResend(false);
    setTimer(60);
    
    await fetch('/api/auth/send-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, type: 'resend' }),
    });
  };

  return (
    <div>
      <div style={{ 
        textAlign: 'center',
        marginBottom: `${24 * scale}px`,
        color: '#718096',
        fontSize: `${14 * scale}px`
      }}>
        We have sent a 6-digit code to<br />
        <strong style={{ color: '#1a202c' }}>{email}</strong>
      </div>

      <InputField
        icon={<Lock size={20 * scale} />}
        type="text"
        placeholder="Enter 6-digit OTP"
        value={otp}
        onChange={setOtp}
        error={error}
        scale={scale}
        maxLength={6}
        onEnter={handleSubmit}
      />

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: `${16 * scale}px`,
        fontSize: `${14 * scale}px`
      }}>
        <span style={{ color: '#718096' }}>
          {canResend ? 'Didn\'t receive code?' : `Resend in ${timer}s`}
        </span>
        {canResend && (
          <button
            onClick={handleResend}
            style={{
              color: '#667eea',
              fontWeight: '600',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              textDecoration: 'underline',
              fontSize: `${14 * scale}px`
            }}
          >
            Resend OTP
          </button>
        )}
      </div>

      <SubmitButton loading={loading} scale={scale} onClick={handleSubmit}>
        Verify OTP
      </SubmitButton>

      <button
        onClick={onBack}
        style={{
          width: '100%',
          marginTop: `${12 * scale}px`,
          padding: `${12 * scale}px`,
          fontSize: `${14 * scale}px`,
          color: '#667eea',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontWeight: '600'
        }}
      >
        ← Back to form
      </button>
    </div>
  );
};