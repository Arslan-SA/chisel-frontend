import { forwardRef } from 'react';

export const Badge = forwardRef((
  { 
    children, 
    variant = 'default', 
    size = 'md', 
    className = '', 
    dot = false,
    dotColor,
    ...props 
  }, ref
) => {
  const baseStyles = 'inline-flex items-center gap-1.5 font-medium rounded-full transition-colors';
  
  const variants = {
    default: 'bg-[var(--bg-app)] text-[var(--text-secondary)] border border-[var(--border)]',
    primary: 'bg-[var(--brand-orange-light)] text-[var(--brand-orange)]',
    secondary: 'bg-[var(--bg-app)] text-[var(--text-primary)] border border-[var(--border)]',
    success: 'bg-green-50 text-green-700',
    warning: 'bg-amber-50 text-amber-700',
    danger: 'bg-red-50 text-red-700',
    info: 'bg-blue-50 text-blue-700',
    outline: 'bg-transparent text-[var(--text-secondary)] border border-[var(--border)]',
    ghost: 'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-app)]',
  };

  const sizes = {
    xs: 'px-2 py-0.5 text-[10px] gap-1',
    sm: 'px-2.5 py-1 text-[11px] gap-1',
    md: 'px-3 py-1 text-[12px] gap-1.5',
    lg: 'px-4 py-1.5 text-[13px] gap-2',
  };

  const dotStyles = 'w-1.5 h-1.5 rounded-full flex-shrink-0';
  const dotColors = {
    default: 'bg-[var(--text-muted)]',
    primary: 'bg-[var(--brand-orange)]',
    success: 'bg-green-500',
    warning: 'bg-amber-500',
    danger: 'bg-red-500',
    info: 'bg-blue-500',
  };

  return (
    <span
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {(dot || dotColor) && (
        <span className={`${dotStyles} ${dotColors[dotColor || variant]}`} />
      )}
      {children}
    </span>
  );
});

Badge.displayName = 'Badge';

export const StatusBadge = ({ status, size = 'md', ...props }) => {
  const statusMap = {
    active: { variant: 'success', label: 'Active', dot: true },
    pending: { variant: 'warning', label: 'Pending', dot: true },
    completed: { variant: 'default', label: 'Completed', dot: true },
    cancelled: { variant: 'danger', label: 'Cancelled', dot: true },
    on_hold: { variant: 'info', label: 'On Hold', dot: true },
    in_progress: { variant: 'primary', label: 'In Progress', dot: true },
    draft: { variant: 'ghost', label: 'Draft', dot: false },
    review: { variant: 'info', label: 'In Review', dot: true },
    approved: { variant: 'success', label: 'Approved', dot: true },
    rejected: { variant: 'danger', label: 'Rejected', dot: true },
  };

  const config = statusMap[status] || { variant: 'default', label: status, dot: false };
  
  return <Badge variant={config.variant} size={size} dot={config.dot} {...props}>{config.label}</Badge>;
};

export const PriorityBadge = ({ priority, size = 'md', ...props }) => {
  const priorityMap = {
    high: { variant: 'danger', label: 'High', dot: true },
    medium: { variant: 'warning', label: 'Medium', dot: true },
    low: { variant: 'success', label: 'Low', dot: true },
    urgent: { variant: 'danger', label: 'Urgent', dot: true },
    critical: { variant: 'danger', label: 'Critical', dot: true },
    none: { variant: 'ghost', label: 'None', dot: false },
  };

  const config = priorityMap[priority] || { variant: 'default', label: priority, dot: false };
  
  return <Badge variant={config.variant} size={size} dot={config.dot} {...props}>{config.label}</Badge>;
};

export const StageBadge = ({ stage, status, size = 'md', ...props }) => {
  const statusVariants = {
    completed: 'success',
    in_progress: 'primary',
    pending: 'warning',
    on_hold: 'info',
    cancelled: 'danger',
    not_started: 'ghost',
  };

  return (
    <Badge 
      variant={statusVariants[status] || 'default'} 
      size={size} 
      dot={status !== 'not_started' && status !== 'cancelled'}
      {...props}
    >
      {stage}
    </Badge>
  );
};

export const DotIndicator = ({ 
  color = 'default', 
  size = 'md', 
  className = '', 
  pulse = false,
  ...props 
}) => {
  const sizes = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3',
  };

  const colors = {
    default: 'bg-[var(--text-muted)]',
    primary: 'bg-[var(--brand-orange)]',
    success: 'bg-green-500',
    warning: 'bg-amber-500',
    danger: 'bg-red-500',
    info: 'bg-blue-500',
    online: 'bg-green-500',
    offline: 'bg-[var(--text-muted)]',
    busy: 'bg-red-500',
    away: 'bg-amber-500',
  };

  return (
    <span
      className={`
        inline-block rounded-full ${sizes[size]} ${colors[color]} ${className}
        ${pulse ? 'animate-pulse' : ''}
      `}
      {...props}
    />
  );
};