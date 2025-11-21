'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Shield, Zap, Lock } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [scale, setScale] = useState(1);

  // Responsive scaling
  useEffect(() => {
    // set mounted asynchronously to avoid synchronous setState inside the effect
    const rafId = requestAnimationFrame(() => {
      setMounted(true);
    });
    
    const calculateScale = () => {
      const baseWidth = 1920;
      const baseHeight = 1080;
      const currentWidth = window.innerWidth;
      const currentHeight = window.innerHeight;
      
      const widthScale = currentWidth / baseWidth;
      const heightScale = currentHeight / baseHeight;
      const newScale = Math.min(widthScale, heightScale, 1.5);
      
      setScale(Math.max(newScale, 0.6));
    };

    calculateScale();
    window.addEventListener('resize', calculateScale);
    return () => {
      window.removeEventListener('resize', calculateScale);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Check if user is already authenticated
  useEffect(() => {
    // Check for session/token
    const token = localStorage.getItem('authToken');
    if (token) {
      // If authenticated, redirect to dashboard
      router.push('/dashboard');
    }
  }, [router]);

  if (!mounted) {
    return null; // Prevent hydration mismatch
  }

  const features = [
    {
      icon: Shield,
      title: 'Secure Authentication',
      description: 'Email-based OTP verification keeps your account safe'
    },
    {
      icon: Zap,
      title: 'Quick Access',
      description: 'Get verified in seconds with our streamlined process'
    },
    {
      icon: Lock,
      title: 'Privacy First',
      description: 'Your data is encrypted and protected at all times'
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: `${20 * scale}px`,
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        maxWidth: `${1200 * scale}px`,
        width: '100%'
      }}>
        {/* Hero Section */}
        <div style={{
          textAlign: 'center',
          marginBottom: `${60 * scale}px`
        }}>
          {/* Logo/Brand */}
          <div style={{
            width: `${100 * scale}px`,
            height: `${100 * scale}px`,
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto',
            marginBottom: `${32 * scale}px`,
            border: `${3 * scale}px solid rgba(255, 255, 255, 0.3)`
          }}>
            <Shield size={50 * scale} color="white" strokeWidth={2} />
          </div>

          {/* Title */}
          <h1 style={{
            fontSize: `${56 * scale}px`,
            fontWeight: '800',
            color: 'white',
            marginBottom: `${16 * scale}px`,
            lineHeight: 1.2,
            textShadow: '0 2px 20px rgba(0,0,0,0.2)'
          }}>
            Secure Authentication
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: `${20 * scale}px`,
            color: 'rgba(255, 255, 255, 0.9)',
            marginBottom: `${40 * scale}px`,
            maxWidth: `${600 * scale}px`,
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            Experience seamless and secure login with email-based OTP verification. 
            No passwords, no hassle.
          </p>

          {/* CTA Buttons */}
          <div style={{
            display: 'flex',
            gap: `${16 * scale}px`,
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginTop: `${40 * scale}px`
          }}>
            <button
              onClick={() => router.push('/register')}
              style={{
                padding: `${16 * scale}px ${40 * scale}px`,
                fontSize: `${18 * scale}px`,
                fontWeight: '600',
                color: '#667eea',
                background: 'white',
                border: 'none',
                borderRadius: `${12 * scale}px`,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: `${8 * scale}px`,
                boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = `translateY(${-2 * scale}px)`;
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.2)';
              }}
            >
              Get Started
              <ArrowRight size={20 * scale} />
            </button>

            <button
              onClick={() => router.push('/login')}
              style={{
                padding: `${16 * scale}px ${40 * scale}px`,
                fontSize: `${18 * scale}px`,
                fontWeight: '600',
                color: 'white',
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
                border: `${2 * scale}px solid rgba(255, 255, 255, 0.3)`,
                borderRadius: `${12 * scale}px`,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              }}
            >
              Sign In
            </button>
          </div>
        </div>

        {/* Features Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: window.innerWidth < 768 ? '1fr' : 'repeat(3, 1fr)',
          gap: `${24 * scale}px`,
          marginTop: `${60 * scale}px`
        }}>
          {features.map((feature, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: `${16 * scale}px`,
                padding: `${32 * scale}px`,
                border: `${1 * scale}px solid rgba(255, 255, 255, 0.2)`,
                textAlign: 'center',
                transition: 'transform 0.3s, background 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = `translateY(${-8 * scale}px)`;
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <div style={{
                width: `${60 * scale}px`,
                height: `${60 * scale}px`,
                background: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                marginBottom: `${20 * scale}px`
              }}>
                <feature.icon size={30 * scale} color="white" />
              </div>
              <h3 style={{
                fontSize: `${20 * scale}px`,
                fontWeight: '700',
                color: 'white',
                marginBottom: `${12 * scale}px`
              }}>
                {feature.title}
              </h3>
              <p style={{
                fontSize: `${14 * scale}px`,
                color: 'rgba(255, 255, 255, 0.8)',
                lineHeight: 1.6
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* How It Works Section */}
        <div style={{
          marginTop: `${80 * scale}px`,
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: `${20 * scale}px`,
          padding: `${48 * scale}px`,
          border: `${1 * scale}px solid rgba(255, 255, 255, 0.2)`
        }}>
          <h2 style={{
            fontSize: `${36 * scale}px`,
            fontWeight: '700',
            color: 'white',
            textAlign: 'center',
            marginBottom: `${40 * scale}px`
          }}>
            How It Works
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: window.innerWidth < 768 ? '1fr' : 'repeat(3, 1fr)',
            gap: `${32 * scale}px`
          }}>
            {[
              { step: '1', title: 'Enter Your Email', description: 'Provide your email address to get started' },
              { step: '2', title: 'Get OTP Code', description: 'Receive a 6-digit code in your inbox' },
              { step: '3', title: 'Verify & Access', description: 'Enter the code and access your dashboard' }
            ].map((item, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <div style={{
                  width: `${60 * scale}px`,
                  height: `${60 * scale}px`,
                  background: 'white',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto',
                  marginBottom: `${20 * scale}px`,
                  fontSize: `${24 * scale}px`,
                  fontWeight: '700',
                  color: '#667eea'
                }}>
                  {item.step}
                </div>
                <h4 style={{
                  fontSize: `${18 * scale}px`,
                  fontWeight: '600',
                  color: 'white',
                  marginBottom: `${8 * scale}px`
                }}>
                  {item.title}
                </h4>
                <p style={{
                  fontSize: `${14 * scale}px`,
                  color: 'rgba(255, 255, 255, 0.8)'
                }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{
          marginTop: `${60 * scale}px`,
          textAlign: 'center',
          paddingTop: `${40 * scale}px`,
          borderTop: `${1 * scale}px solid rgba(255, 255, 255, 0.2)`
        }}>
          <p style={{
            fontSize: `${14 * scale}px`,
            color: 'rgba(255, 255, 255, 0.7)'
          }}>
            © 2024 Secure Auth System. Built with Next.js & TypeScript.
          </p>
          <div style={{
            marginTop: `${16 * scale}px`,
            display: 'flex',
            gap: `${24 * scale}px`,
            justifyContent: 'center',
            fontSize: `${14 * scale}px`
          }}>
            <a href="#" style={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none' }}>Privacy</a>
            <a href="#" style={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none' }}>Terms</a>
            <a href="#" style={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none' }}>Support</a>
          </div>
        </div>
      </div>
    </div>
  );
}