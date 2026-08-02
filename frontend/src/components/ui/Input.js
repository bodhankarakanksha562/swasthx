import React from 'react';
import { cn } from '../../utils/cn';

export const Input = React.forwardRef(({ className, label, error, icon: Icon, ...props }, ref) => (
  <div className="space-y-1.5">
    {label && (
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
    )}
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
      )}
      <input
        ref={ref}
        className={cn(
          'w-full px-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-600',
          'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100',
          'placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary',
          'transition-all duration-200 min-h-[48px]',
          Icon && 'pl-12',
          error && 'border-emergency focus:ring-emergency/30',
          className
        )}
        {...props}
      />
    </div>
    {error && <p className="text-sm text-emergency">{error}</p>}
  </div>
));

Input.displayName = 'Input';

export const Select = ({ className, label, children, ...props }) => (
  <div className="space-y-1.5">
    {label && (
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
    )}
    <select
      className={cn(
        'w-full px-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-600',
        'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100',
        'focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary min-h-[48px]',
        className
      )}
      {...props}
    >
      {children}
    </select>
  </div>
);

export const Textarea = ({ className, label, ...props }) => (
  <div className="space-y-1.5">
    {label && (
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
    )}
    <textarea
      className={cn(
        'w-full px-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-600',
        'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 resize-none',
        'focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary',
        className
      )}
      {...props}
    />
  </div>
);

export default Input;
