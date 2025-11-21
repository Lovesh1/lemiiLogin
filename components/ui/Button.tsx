import React from 'react';
import { ArrowRight } from 'lucide-react';
export const SubmitButton: React.FC<{
  loading: boolean;
  scale: number;
  children: React.ReactNode;
  onClick: () => void;
}> = ({ loading, scale, children, onClick }) => {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      style={{
        width: '100%',
        padding: `${14 * scale}px`,
        fontSize: `${16 * scale}px`,
        fontWeight: '600',
        color: 'white',
        background: loading ? '#a0aec0' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        border: 'none',
        borderRadius: `${8 * scale}px`,
        cursor: loading ? 'not-allowed' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: `${8 * scale}px`,
        transition: 'all 0.2s',
        marginTop: `${8 * scale}px`
      }}
    >
      {loading ? 'Processing...' : children}
      {!loading && <ArrowRight size={20 * scale} />}
    </button>
  );
};