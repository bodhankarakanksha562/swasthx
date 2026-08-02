import React from 'react';
import { HeartPulse, Cross } from 'lucide-react';

// SwasthX Logo Component
export const Logo = ({ size = 'md', showText = true, variant = 'default' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-8 h-8',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-4xl',
  };

  // Custom SVG Medical Cross with Plus
  const MedicalCrossLogo = () => (
    <svg 
      viewBox="0 0 100 100" 
      className={iconSizes[size]}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Medical Cross */}
      <rect x="38" y="10" width="24" height="80" rx="4" fill="white" />
      <rect x="10" y="38" width="80" height="24" rx="4" fill="white" />
      
      {/* Heart Pulse Line */}
      <path 
        d="M15 50 L30 50 L35 40 L45 60 L55 35 L65 55 L70 50 L85 50" 
        stroke="white" 
        strokeWidth="3" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        fill="none"
        opacity="0.4"
      />
      
      {/* Center Circle */}
      <circle cx="50" cy="50" r="12" fill="#DC2626" stroke="white" strokeWidth="2" />
    </svg>
  );

  // Gradient options
  const gradients = {
    default: 'from-emergency-500 to-medical-500',
    emergency: 'from-emergency-600 to-emergency-400',
    medical: 'from-medical-600 to-medical-400',
    success: 'from-success-600 to-success-400',
  };

  return (
    <div className="flex items-center gap-3">
      <div className={`${sizeClasses[size]} bg-gradient-to-br ${gradients[variant]} rounded-xl flex items-center justify-center shrink-0 shadow-lg`}>
        <MedicalCrossLogo />
      </div>
      {showText && (
        <span className={`${textSizes[size]} font-bold bg-gradient-to-r from-emergency-500 to-medical-500 bg-clip-text text-transparent`}>
          SwasthX
        </span>
      )}
    </div>
  );
};

// Alternative: Simple Icon-based Logo
export const LogoSimple = ({ size = 'md', icon: Icon = HeartPulse, className = '' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-8 h-8',
  };

  return (
    <div className={`${sizeClasses[size]} bg-gradient-to-br from-emergency-500 to-medical-500 rounded-xl flex items-center justify-center shrink-0 shadow-lg ${className}`}>
      <Icon className={`${iconSizes[size]} text-white`} />
    </div>
  );
};

export default Logo;
