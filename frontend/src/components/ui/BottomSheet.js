import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export const BottomSheet = ({ children, className }) => (
  <motion.div
    initial={{ y: '100%' }}
    animate={{ y: 0 }}
    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
    className={cn(
      'fixed bottom-0 left-0 right-0 z-40',
      'bg-white dark:bg-slate-800 rounded-t-3xl shadow-elevated',
      'border-t border-slate-100 dark:border-slate-700',
      'max-h-[85vh] overflow-y-auto',
      className
    )}
  >
    <div className="flex justify-center pt-3 pb-2">
      <div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
    </div>
    {children}
  </motion.div>
);

export default BottomSheet;
