'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { OTPVerification } from '@/components/auth/OTPVerification';

export default function RegisterPage() {
  const [step, setStep] = useState<'form' | 'otp'>('form');
  const [userData, setUserData] = useState({ email: '', username: '' });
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
          Create Account
        </h1>
        <p style={{ fontSize: '14px', color: '#718096', textAlign: 'center', marginBottom: '32px' }}>
          Sign up to get started
        </p>

        {step === 'form' ? (
          <RegisterForm
            onSuccess={(email, username) => {
              setUserData({ email, username });
              setStep('otp');
            }}
          />
        ) : (
          <OTPVerification
            email={userData.email}
            onSuccess={() => router.push('/dashboard')}
            onBack={() => setStep('form')}
          />
        )}
      </div>
    </div>
  );
}