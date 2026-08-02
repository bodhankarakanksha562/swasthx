import React from 'react';
import { cn } from '../../utils/cn';

export const ECGLoader = ({ size = 'md', color = 'emergency', className }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  const colorClasses = {
    emergency: 'stroke-emergency-500',
    medical: 'stroke-medical-500',
    success: 'stroke-success-500',
    warning: 'stroke-warning-500',
  };

  return (
    <div className={cn('relative inline-flex items-center justify-center', sizeClasses[size], className)}>
      <svg
        className={cn('w-full h-full', colorClasses[color])}
        viewBox="0 0 100 100"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M 10 50 L 25 50 L 30 50 L 35 20 L 40 80 L 45 50 L 50 50 L 55 30 L 60 70 L 65 50 L 70 50 L 90 50"
          className="animate-ecg"
          style={{
            strokeDasharray: '100',
            strokeDashoffset: '100',
            animation: 'ecgDraw 1.5s ease-in-out infinite',
          }}
        />
      </svg>
      <style jsx>{`
        @keyframes ecgDraw {
          0% { stroke-dashoffset: 100; }
          50% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -100; }
        }
      `}</style>
    </div>
  );
};

export const PulseLoader = ({ size = 'md', className }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <div className={cn('flex items-center gap-1', className)}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={cn(
            'rounded-full bg-emergency-500',
            sizeClasses[size],
            'animate-typing'
          )}
          style={{
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
};

export const ShockwaveEffect = ({ isActive, onComplete, className }) => {
  if (!isActive) return null;

  return (
    <div
      className={cn(
        'absolute inset-0 rounded-full bg-emergency-500/30',
        'animate-shockwave',
        className
      )}
      onAnimationEnd={onComplete}
    />
  );
};

export default ECGLoader;
