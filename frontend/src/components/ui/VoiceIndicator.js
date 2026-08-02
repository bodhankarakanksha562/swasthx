import React from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';
import { cn } from '../../utils/cn';

export const VoiceIndicator = ({ 
  isActive = false, 
  isListening = false,
  className,
  ...props 
}) => {
  return (
    <div
      className={cn(
        'voice-indicator',
        isActive && 'bg-emergency-100 dark:bg-emergency-900/30',
        isListening && 'animate-pulse',
        className
      )}
      role="status"
      aria-live="polite"
      aria-label={isListening ? 'Voice assistant listening' : 'Voice assistant available'}
      {...props}
    >
      {isListening ? (
        <Mic className="w-4 h-4" />
      ) : (
        <MicOff className="w-4 h-4" />
      )}
      <span className="text-xs">
        {isListening ? 'Listening...' : 'Voice Ready'}
      </span>
    </div>
  );
};

export const VoiceCommandButton = ({ 
  onClick, 
  isActive = false,
  className,
  ...props 
}) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-2 px-4 py-2 rounded-xl',
        'bg-medical-500 text-white font-medium',
        'hover:bg-medical-600 transition-colors',
        'focus:outline-none focus:ring-4 focus:ring-medical-500/30',
        'active:scale-95',
        isActive && 'animate-pulse',
        className
      )}
      aria-label={isActive ? 'Stop voice command' : 'Start voice command'}
      aria-pressed={isActive}
      {...props}
    >
      <Volume2 className="w-4 h-4" />
      <span className="text-sm">Voice Command</span>
    </button>
  );
};

export default VoiceIndicator;
