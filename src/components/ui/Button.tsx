import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseClasses =
    'inline-flex items-center justify-center font-medium rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed touch-target';

  const sizeClasses = {
    sm: 'text-xs px-3.5 py-1.5 h-9',
    md: 'text-sm px-5 py-2.5 h-11',
    lg: 'text-base px-6 py-3.5 h-13',
  };

  const variantClasses = {
    primary: 'bg-forest hover:bg-forest-hover text-white focus:ring-forest shadow-sm',
    accent: 'bg-terracotta hover:bg-terracotta-hover text-white focus:ring-terracotta shadow-sm',
    secondary: 'bg-[#EBF3EF] hover:bg-[#D5E5DE] text-forest focus:ring-forest',
    outline: 'border border-warm hover:border-forest text-charcoal bg-white hover:bg-[#FAF7F2] focus:ring-forest',
    ghost: 'text-charcoal hover:bg-[#FAF7F2] focus:ring-warm',
    danger: 'bg-red-600 hover:bg-red-700 text-white focus:ring-red-600 shadow-sm',
  };

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          <span>Processing...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
};

