import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '../../utils/cn';

export const Timeline = ({ steps, currentStep = 0 }) => (
  <div className="space-y-0">
    {steps.map((step, index) => {
      const done = step.done ?? index < currentStep;
      const active = index === currentStep && !done;
      return (
        <div key={step.step || step.label || index} className="flex gap-4">
          <div className="flex flex-col items-center">
            <motion.div
              initial={false}
              animate={{
                scale: active ? [1, 1.1, 1] : 1,
                backgroundColor: done ? '#16A34A' : active ? '#2563EB' : '#E2E8F0',
              }}
              transition={{ duration: active ? 1.5 : 0.3, repeat: active ? Infinity : 0 }}
              className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center shrink-0',
                done ? 'bg-success text-white' : active ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-600'
              )}
            >
              {done ? <Check className="w-5 h-5" /> : (
                <span className="text-sm font-bold text-slate-500 dark:text-slate-300">{index + 1}</span>
              )}
            </motion.div>
            {index < steps.length - 1 && (
              <div className={cn('w-0.5 h-12', done ? 'bg-success' : 'bg-slate-200 dark:bg-slate-600')} />
            )}
          </div>
          <div className="pb-8 pt-2">
            <p className={cn('font-semibold', done || active ? 'text-slate-800 dark:text-slate-100' : 'text-slate-400')}>
              {step.step || step.label}
            </p>
            {step.time && <p className="text-sm text-slate-500 mt-0.5">{step.time}</p>}
            {step.description && <p className="text-sm text-slate-500 mt-1">{step.description}</p>}
          </div>
        </div>
      );
    })}
  </div>
);

export default Timeline;
