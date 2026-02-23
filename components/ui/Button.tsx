import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'approve' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  fullWidth?: boolean;
}

const variantStyles: Record<string, string> = {
  primary:
    'bg-[#2D3282] text-white hover:bg-[#21226B] focus:ring-[#2D3282] border border-transparent',
  secondary:
    'bg-white text-[#374151] hover:bg-[#F9FAFB] focus:ring-[#2D3282] border border-[#D1D5DB]',
  outline:
    'bg-transparent text-[#2D3282] hover:bg-[#EEEFF7] focus:ring-[#2D3282] border border-[#2D3282]',
  danger:
    'bg-[#DC2626] text-white hover:bg-[#B91C1C] focus:ring-[#DC2626] border border-transparent',
  approve:
    'bg-[#16A34A] text-white hover:bg-[#15803D] focus:ring-[#16A34A] border border-transparent',
  ghost:
    'bg-transparent text-[#4B5563] hover:bg-[#F3F4F6] focus:ring-[#2D3282] border border-transparent',
};

const sizeStyles: Record<string, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-sm',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        inline-flex items-center justify-center font-medium rounded-md
        transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
