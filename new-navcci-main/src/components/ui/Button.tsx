import { type ButtonProps } from '../../types';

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
  const baseStyles =
    'inline-flex items-center justify-center font-ui font-semibold uppercase transition-all duration-200 cursor-pointer select-none';

  const variantStyles = {
    primary: 'bg-navcci-fg text-navcci-cream hover:bg-navcci-fg/90 active:scale-[0.98]',
    secondary:
      'bg-transparent text-navcci-fg border border-navcci-fg/20 hover:bg-navcci-fg/5 active:scale-[0.98]',
    ghost: 'bg-transparent text-navcci-fg hover:bg-navcci-fg/5 active:scale-[0.98]',
    gold: 'bg-navcci-accent text-navcci-cream hover:bg-navcci-accent/90 active:scale-[0.98]',
  };

  const sizeStyles = {
    sm: 'text-button px-5 py-2.5 rounded-pill gap-2',
    md: 'text-button px-6 py-3 rounded-pill gap-2',
    lg: 'text-button px-8 py-3.5 rounded-pill gap-2.5',
  };

  const classes = [
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    fullWidth ? 'w-full' : '',
    disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}
