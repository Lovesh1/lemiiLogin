'use client';

import React, { useState } from 'react';
import { Mail, User } from 'lucide-react';
import { InputField } from './InputField';
import { registerSchema } from '@/lib/validations/auth';
import { useResponsiveScale } from '@/lib/hooks/useResponsiveScale';
import { SubmitButton } from '../ui/Button';

interface RegisterFormProps {
  onSuccess: (email: string, username: string) => void;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({ email: '', username: '' });
  const [errors, setErrors] = useState<{ email?: string; username?: string }>({});
  const [loading, setLoading] = useState(false);
  const scale = useResponsiveScale();

  const handleSubmit = async () => {
    try {
      // Validate with Zod
      registerSchema.parse(formData);
      setErrors({});
      
      setLoading(true);
      
      // Call API to send OTP
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, username: formData.username, type: 'register' }),
      });
      
      if (!response.ok) throw new Error('Failed to send OTP');
      
      setLoading(false);
      onSuccess(formData.email, formData.username);
    } catch (error: any) {
      setLoading(false);
      if (error.errors) {
        const newErrors: any = {};
        error.errors.forEach((err: any) => {
          newErrors[err.path[0]] = err.message;
        });
        setErrors(newErrors);
      }
    }
  };

  return (
    <div>
      <InputField
        icon={<User size={20 * scale} />}
        type="text"
        placeholder="Username"
        value={formData.username}
        onChange={(value) => setFormData({ ...formData, username: value })}
        error={errors.username}
        scale={scale}
        onEnter={handleSubmit}
      />
      <InputField
        icon={<Mail size={20 * scale} />}
        type="email"
        placeholder="Email address"
        value={formData.email}
        onChange={(value) => setFormData({ ...formData, email: value })}
        error={errors.email}
        scale={scale}
        onEnter={handleSubmit}
      />
      <SubmitButton loading={loading} scale={scale} onClick={handleSubmit}>
        Continue
      </SubmitButton>
    </div>
  );
};