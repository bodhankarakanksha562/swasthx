import React from 'react';
import { cn } from '../../utils/cn';

const variants = {
  default: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
  primary: 'bg-medical-50 text-medical dark:bg-medical/20 dark:text-medical-100',
  emergency: 'bg-emergency-50 text-emergency dark:bg-emergency/20',
  success: 'bg-success-50 text-success dark:bg-success/20',
  warning: 'bg-warning-50 text-warning dark:bg-warning/20',
  info: 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
};

export const Badge = ({ children, variant = 'default', className, pulse }) => (
  <span
    className={cn(
      'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold',
      variants[variant],
      pulse && 'animate-pulse',
      className
    )}
  >
    {children}
  </span>
);

export const StatusBadge = ({ status }) => {
  const map = {
    pending: { label: 'Pending', variant: 'warning' },
    ambulance_assigned: { label: 'Ambulance Assigned', variant: 'primary' },
    en_route: { label: 'En Route', variant: 'primary' },
    arrived: { label: 'Arrived', variant: 'success' },
    patient_onboard: { label: 'Patient Onboard', variant: 'info' },
    at_hospital: { label: 'At Hospital', variant: 'success' },
    resolved: { label: 'Resolved', variant: 'default' },
    cancelled: { label: 'Cancelled', variant: 'default' },
    critical: { label: 'Critical', variant: 'emergency' },
    online: { label: 'Online', variant: 'success' },
    offline: { label: 'Offline', variant: 'default' },
  };
  const config = map[status] || { label: status?.replace(/_/g, ' '), variant: 'default' };
  return <Badge variant={config.variant}>{config.label}</Badge>;
};

export default Badge;
