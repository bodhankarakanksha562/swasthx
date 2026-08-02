import React from 'react';
import { cn } from '../../utils/cn';

const variants = {
  primary: 'bg-medical text-white hover:bg-medical-600 shadow-sm',
  emergency: 'gradient-emergency text-white hover:opacity-90 shadow-glow-red',
  secondary: 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-600',
  outline: 'border-2 border-medical text-medical hover:bg-medical-50 dark:hover:bg-medical/10',
  ghost: 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800',
  success: 'bg-success text-white hover:opacity-90',
  danger: 'bg-emergency text-white hover:bg-emergency-600',
  medical: 'bg-medical text-white hover:bg-medical-600 shadow-sm',
};

const sizes = {
  sm: 'px-3 py-2 text-sm rounded-xl',
  md: 'px-5 py-3 text-base rounded-2xl',
  lg: 'px-6 py-4 text-lg rounded-2xl',
  xl: 'px-8 py-5 text-xl rounded-2xl',
  icon: 'p-3 rounded-2xl',
  emergency: 'px-8 py-6 text-xl rounded-2xl btn-emergency',
};

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className,
  loading,
  disabled,
  ...props
}) => (
  <button
    className={cn(
      'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200',
      'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emergency-500/20 focus-visible:ring-offset-2',
      'disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]',
      'btn-touch',
      variants[variant],
      sizes[size],
      className
    )}
    disabled={disabled || loading}
    {...props}
  >
    {loading ? (
      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
    ) : null}
    {children}
  </button>
);

export default Button;
