import {  AlertCircle } from 'lucide-react';
export const InputField: React.FC<{
  icon: React.ReactNode;
  type: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  scale: number;
  maxLength?: number;
  onEnter?: () => void;
}> = ({ icon, type, placeholder, value, onChange, error, scale, maxLength, onEnter }) => {
  return (
    <div style={{ marginBottom: `${20 * scale}px` }}>
      <div style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div style={{
          position: 'absolute',
          left: `${16 * scale}px`,
          color: error ? '#e53e3e' : '#a0aec0',
          pointerEvents: 'none'
        }}>
          {icon}
        </div>
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && onEnter) {
              onEnter();
            }
          }}
          maxLength={maxLength}
          style={{
            width: '100%',
            padding: `${14 * scale}px ${16 * scale}px ${14 * scale}px ${48 * scale}px`,
            fontSize: `${15 * scale}px`,
            border: `${2 * scale}px solid ${error ? '#e53e3e' : '#e2e8f0'}`,
            borderRadius: `${8 * scale}px`,
            outline: 'none',
            transition: 'all 0.2s',
            fontFamily: 'inherit'
          }}
          onFocus={(e) => {
            if (!error) e.target.style.borderColor = '#667eea';
          }}
          onBlur={(e) => {
            if (!error) e.target.style.borderColor = '#e2e8f0';
          }}
        />
      </div>
      {error && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: `${6 * scale}px`,
          marginTop: `${6 * scale}px`,
          color: '#e53e3e',
          fontSize: `${13 * scale}px`
        }}>
          <AlertCircle size={14 * scale} />
          {error}
        </div>
      )}
    </div>
  );
};


