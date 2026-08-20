import { type ButtonProps } from '../../types';

const variantStyles: Record<string, React.CSSProperties> = {
  primary: { backgroundColor: '#171713', color: '#f4f1ea' },
  secondary: { backgroundColor: 'transparent', color: '#171713', border: '1px solid rgba(23,23,19,0.2)' },
  ghost: { backgroundColor: 'transparent', color: '#171713' },
  gold: { backgroundColor: '#987000', color: '#f4f1ea' },
};

const sizeStyles: Record<string, React.CSSProperties> = {
  sm: { fontSize: 13, padding: '10px 20px', borderRadius: 64, gap: 8 },
  md: { fontSize: 13, padding: '12px 24px', borderRadius: 64, gap: 8 },
  lg: { fontSize: 13, padding: '14px 32px', borderRadius: 64, gap: 10 },
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  href,
  icon,
  iconPosition = 'right',
  fullWidth = false,
  disabled = false,
}: ButtonProps) {
  const baseStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: '"Instrument Sans", sans-serif',
    fontWeight: 500,
    letterSpacing: '0.03em',
    textTransform: 'uppercase' as const,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    width: fullWidth ? '100%' : undefined,
    transition: 'background-color 0.2s ease, color 0.2s ease',
    textDecoration: 'none',
    border: 'none',
    lineHeight: '1em',
    whiteSpace: 'nowrap' as const,
    ...variantStyles[variant],
    ...sizeStyles[size],
  };

  const content = (
    <>
      {icon && iconPosition === 'left' && <span style={{ flexShrink: 0 }}>{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span style={{ flexShrink: 0 }}>{icon}</span>}
    </>
  );

  if (href) {
    return (
      <a href={href} style={baseStyles} className={className}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" style={baseStyles} onClick={onClick} disabled={disabled} className={className}>
      {content}
    </button>
  );
}
