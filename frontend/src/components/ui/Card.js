import React from 'react';
import { cn } from '../../utils/cn';

export const Card = ({ children, className, hover, glass, emergency, ...props }) => (
  <div
    className={cn(
      'bg-white dark:bg-slate-800 rounded-2xl shadow-card border border-slate-100 dark:border-slate-700',
      emergency && 'border-emergency-200 dark:border-emergency-800',
      hover && 'transition-all duration-200 hover:shadow-elevated hover:-translate-y-0.5 cursor-pointer',
      glass && 'glass-card',
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export const CardHeader = ({ children, className }) => (
  <div className={cn('px-6 pt-6 pb-2', className)}>{children}</div>
);

export const CardTitle = ({ children, className }) => (
  <h3 className={cn('text-lg font-bold text-slate-800 dark:text-slate-100', className)}>{children}</h3>
);

export const CardDescription = ({ children, className }) => (
  <p className={cn('text-sm text-slate-500 dark:text-slate-400 mt-1', className)}>{children}</p>
);

export const CardContent = ({ children, className }) => (
  <div className={cn('px-6 py-4', className)}>{children}</div>
);

export default Card;
