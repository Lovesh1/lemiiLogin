'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LoginForm } from '@/components/auth/LoginForm';
import { OTPVerification } from '@/components/auth/OTPVerification';

export default function LoginPage() {
  const [step, setStep] = useState<'form' | 'otp'>('form');
  const [email, setEmail] = useState('');
  const router = useRouter();

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '40px',
        maxWidth: '480px',
        width: '100%'
      }}>
        <h1 style={{ fontSize: '32px', fontWeight: '700', textAlign: 'center', marginBottom: '8px' }}>
          Welcome Back
        </h1>
        <p style={{ fontSize: '14px', color: '#718096', textAlign: 'center', marginBottom: '32px' }}>
          Sign in to your account
        </p>

        {step === 'form' ? (
          <LoginForm
            onSuccess={(email) => {
              setEmail(email);
              setStep('otp');
            }}
          />
        ) : (
          <OTPVerification
            email={email}
            onSuccess={() => router.push('/dashboard')}
            onBack={() => setStep('form')}
          />
        )}
      </div>
    </div>
  );
}