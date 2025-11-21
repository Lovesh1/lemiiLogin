'use client';

import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import { InputField } from './InputField';
import { SubmitButton } from '../ui/Button';
import { loginSchema } from '@/lib/validations/auth';
import { useResponsiveScale } from '@/lib/hooks/useResponsiveScale';

interface LoginFormProps {
  onSuccess: (email: string) => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSuccess }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const scale = useResponsiveScale();

  const handleSubmit = async () => {
    try {
      // Validate with Zod
      loginSchema.parse({ email });
      setError('');
      
      setLoading(true);
      
      // Call API to send OTP
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, type: 'login' }),
      });
      
      if (!response.ok) throw new Error('Failed to send OTP');
      
      setLoading(false);
      onSuccess(email);
    } catch (error: any) {
      setLoading(false);
      if (error.errors) {
        setError(error.errors[0].message);
      }
    }
  };

  return (
    <div>
      <InputField
        icon={<Mail size={20 * scale} />}
        type="email"
        placeholder="Email address"
        value={email}
        onChange={setEmail}
        error={error}
        scale={scale}
        onEnter={handleSubmit}
      />
      <SubmitButton loading={loading} scale={scale} onClick={handleSubmit}>
        Continue
      </SubmitButton>
    </div>
  );
};