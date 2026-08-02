import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './Card';
import { Badge } from './Badge';
import { cn } from '../../utils/cn';
import { 
  Clock, 
  MapPin, 
  Phone, 
  AlertTriangle,
  CheckCircle,
  Activity,
  HeartPulse
} from 'lucide-react';

export const EmergencyCard = ({
  id,
  type = 'medical',
  status = 'pending',
  location,
  time,
  severity = 'medium',
  patientInfo,
  assignedTo,
  className,
  onClick,
  ...props
}) => {
  const severityConfig = {
    low: { color: 'success', label: 'Low' },
    medium: { color: 'warning', label: 'Medium' },
    high: { color: 'emergency', label: 'High' },
    critical: { color: 'emergency', label: 'Critical' },
  };

  const typeConfig = {
    medical: { icon: HeartPulse, label: 'Medical' },
    accident: { icon: AlertTriangle, label: 'Accident' },
    fire: { icon: AlertTriangle, label: 'Fire' },
    other: { icon: Activity, label: 'Other' },
  };

  const TypeIcon = typeConfig[type]?.icon || Activity;
  const severityInfo = severityConfig[severity] || severityConfig.medium;

  return (
    <Card
      emergency={severity === 'critical' || severity === 'high'}
      hover={!!onClick}
      className={cn('overflow-hidden', className)}
      onClick={onClick}
      {...props}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className={cn(
              'p-2 rounded-xl',
              type === 'medical' && 'bg-medical-50 dark:bg-medical-900/20 text-medical-600 dark:text-medical-400',
              type === 'accident' && 'bg-emergency-50 dark:bg-emergency-900/20 text-emergency-600 dark:text-emergency-400',
              type === 'fire' && 'bg-warning-50 dark:bg-warning-900/20 text-warning-600 dark:text-warning-400'
            )}>
              <TypeIcon className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-base">{typeConfig[type]?.label || 'Emergency'}</CardTitle>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">#{id}</p>
            </div>
          </div>
          <Badge variant={severityInfo.color} pulse={severity === 'critical'}>
            {severityInfo.label}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          <MapPin className="w-4 h-4 flex-shrink-0 text-slate-400" />
          <span className="truncate">{location}</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          <Clock className="w-4 h-4 flex-shrink-0 text-slate-400" />
          <span>{time}</span>
        </div>

        {patientInfo && (
          <div className="pt-2 border-t border-slate-100 dark:border-slate-700">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Patient Info</p>
            <p className="text-sm text-slate-700 dark:text-slate-200">{patientInfo}</p>
          </div>
        )}

        {assignedTo && (
          <div className="flex items-center gap-2 pt-2">
            <CheckCircle className="w-4 h-4 text-success-500" />
            <span className="text-sm text-slate-600 dark:text-slate-300">
              Assigned to: <span className="font-medium">{assignedTo}</span>
            </span>
          </div>
        )}

        <Badge variant={status === 'resolved' ? 'success' : 'primary'} className="w-full justify-center">
          {status.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      </CardContent>
    </Card>
  );
};

export const EmergencyStatsCard = ({
  title,
  value,
  change,
  icon: Icon,
  color = 'primary',
  className,
  ...props
}) => {
  const colorConfig = {
    primary: 'bg-medical-50 dark:bg-medical-900/20 text-medical-600 dark:text-medical-400',
    emergency: 'bg-emergency-50 dark:bg-emergency-900/20 text-emergency-600 dark:text-emergency-400',
    success: 'bg-success-50 dark:bg-success-900/20 text-success-600 dark:text-success-400',
    warning: 'bg-warning-50 dark:bg-warning-900/20 text-warning-600 dark:text-warning-400',
  };

  return (
    <Card className={className} {...props}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{title}</p>
            <p className="text-emergency-3xl font-bold text-slate-900 dark:text-slate-100">{value}</p>
            {change !== undefined && (
              <p className={cn(
                'text-sm mt-1',
                change >= 0 ? 'text-success-600 dark:text-success-400' : 'text-emergency-600 dark:text-emergency-400'
              )}>
                {change >= 0 ? '+' : ''}{change}% from last hour
              </p>
            )}
          </div>
          <div className={cn('p-3 rounded-2xl', colorConfig[color])}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmergencyCard;
