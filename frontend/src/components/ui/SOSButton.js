import React, { useState } from 'react';
import { AlertTriangle, Phone } from 'lucide-react';
import { cn } from '../../utils/cn';
import { ShockwaveEffect } from './ECGLoader';

export const SOSButton = ({ 
  onActivate, 
  isActive = false, 
  variant = 'primary',
  size = 'lg',
  className,
  ...props 
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const [showShockwave, setShowShockwave] = useState(false);

  const handlePress = () => {
    setIsPressed(true);
    setShowShockwave(true);
    onActivate?.();
  };

  const handleRelease = () => {
    setIsPressed(false);
  };

  const handleShockwaveComplete = () => {
    setShowShockwave(false);
  };

  return (
    <button
      className={cn(
        'relative overflow-hidden rounded-full font-bold transition-all duration-200',
        'focus:outline-none focus:ring-4 focus:ring-emergency-500/30',
        'active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
        'shadow-lg hover:shadow-xl',
        variant === 'primary' && 'bg-emergency-500 text-white hover:bg-emergency-600',
        variant === 'secondary' && 'bg-white text-emergency-600 border-4 border-emergency-500 hover:bg-emergency-50',
        size === 'lg' && 'min-h-[140px] min-w-[140px] text-2xl',
        size === 'xl' && 'min-h-[180px] min-w-[180px] text-3xl',
        size === '2xl' && 'min-h-[220px] min-w-[220px] text-4xl',
        size === 'full' && 'w-full h-24 text-xl',
        isActive && 'animate-sos-pulse shadow-glow-red animate-glow',
        isPressed && 'scale-95',
        className
      )}
      onMouseDown={handlePress}
      onMouseUp={handleRelease}
      onMouseLeave={handleRelease}
      onTouchStart={handlePress}
      onTouchEnd={handleRelease}
      aria-label="Emergency SOS button"
      aria-pressed={isActive}
      {...props}
    >
      {showShockwave && (
        <ShockwaveEffect 
          isActive={showShockwave} 
          onComplete={handleShockwaveComplete}
          className="rounded-full"
        />
      )}
      
      <div className="relative z-10 flex flex-col items-center justify-center gap-2">
        {variant === 'primary' ? (
          <AlertTriangle className={cn(
            size === '2xl' ? 'w-16 h-16' : size === 'xl' ? 'w-12 h-12' : 'w-10 h-10',
            'animate-heartbeat'
          )} />
        ) : (
          <Phone className={cn(
            size === '2xl' ? 'w-16 h-16' : size === 'xl' ? 'w-12 h-12' : 'w-10 h-10'
          )} />
        )}
        <span className="font-bold tracking-wider">SOS</span>
        {size !== 'full' && (
          <span className="text-xs font-normal opacity-80">Tap for Help</span>
        )}
      </div>
      
      {isActive && (
        <div className="absolute inset-0 bg-gradient-to-r from-emergency-500 to-emergency-600 opacity-50 animate-pulse rounded-full" />
      )}
    </button>
  );
};

export default SOSButton;
