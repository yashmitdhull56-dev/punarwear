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
  // Architectural, professional luxury styling: subtle 4px radius, clean letter-spacing, precise height
  const baseClasses =
    'inline-flex items-center justify-center font-medium rounded-sm transition-all duration-150 focus:outline-none focus:ring-1 focus:ring-offset-1 disabled:opacity-40 disabled:cursor-not-allowed select-none';

  const sizeClasses = {
    sm: 'text-xs px-3.5 h-8 tracking-wider uppercase',
    md: 'text-xs sm:text-sm px-5 h-11 tracking-wide',
    lg: 'text-sm px-7 h-12 tracking-wide font-semibold',
  };

  const variantClasses = {
    primary: 'bg-[#1F4D3A] hover:bg-[#163B2C] text-white focus:ring-[#1F4D3A] border border-transparent shadow-xs',
    accent: 'bg-[#C8553D] hover:bg-[#AF442E] text-white focus:ring-[#C8553D] border border-transparent shadow-xs',
    secondary: 'bg-[#EBF3EF] hover:bg-[#DFECE6] text-[#1F4D3A] border border-[#1F4D3A]/10',
    outline: 'border border-[#D9D4CB] hover:border-[#222222] text-[#222222] bg-white hover:bg-[#FAF7F2]',
    ghost: 'text-[#222222] hover:bg-[#FAF7F2] border border-transparent',
    danger: 'bg-rose-700 hover:bg-rose-800 text-white focus:ring-rose-700',
  };

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-3.5 w-3.5 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          <span className="text-xs">Processing...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
};
