import React from 'react';
import { cn } from '../../utils/cn';

export const Skeleton = ({ className }) => (
  <div className={cn('skeleton', className)} />
);

export const SkeletonCard = () => (
  <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 space-y-4 border border-slate-100 dark:border-slate-700">
    <Skeleton className="h-4 w-1/3" />
    <Skeleton className="h-8 w-2/3" />
    <Skeleton className="h-20 w-full" />
  </div>
);

export default Skeleton;
