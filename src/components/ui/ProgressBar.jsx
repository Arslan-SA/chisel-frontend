import { forwardRef } from 'react';

export const ProgressBar = forwardRef((
  { 
    value = 0, 
    max = 100, 
    showLabel = false,
    label,
    variant = 'default',
    size = 'md',
    className = '',
    showValue = true,
    ...props 
  }, ref
) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  const variants = {
    default: 'bg-[var(--brand-orange)]',
    success: 'bg-green-500',
    warning: 'bg-amber-500',
    danger: 'bg-red-500',
    info: 'bg-blue-500',
  };

  const sizes = {
    xs: 'h-1',
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
    xl: 'h-4',
  };

  const trackStyles = {
    xs: 'bg-[var(--bg-app)]',
    sm: 'bg-[var(--bg-app)]',
    md: 'bg-[var(--border)]',
    lg: 'bg-[var(--border)]',
    xl: 'bg-[var(--border)]',
  };

  return (
    <div ref={ref} className={`w-full ${className}`} {...props}>
      {label && (
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-sm font-medium text-[var(--text-primary)]">{label}</span>
          {showValue && (
            <span className="text-sm text-[var(--text-secondary)] font-mono">
              {percentage.toFixed(0)}%
            </span>
          )}
        </div>
      )}
      <div className={`relative ${sizes[size]} rounded-full overflow-hidden ${trackStyles[size]}`}>
        <div
          className={`h-full rounded-full transition-all duration-300 ease-out ${variants[variant]}`}
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={label || 'Progress'}
        />
      </div>
    </div>
  );
});

ProgressBar.displayName = 'ProgressBar';

export const CircularProgress = forwardRef((
  { 
    value = 0, 
    max = 100, 
    size = 'md', 
    strokeWidth = 4,
    showValue = true,
    variant = 'default',
    className = '',
    label,
    ...props 
  }, ref
) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const sizes = {
    xs: { size: 32, radius: 14, stroke: 3 },
    sm: { size: 48, radius: 18, stroke: 4 },
    md: { size: 64, radius: 24, stroke: 5 },
    lg: { size: 80, radius: 30, stroke: 6 },
    xl: { size: 96, radius: 38, stroke: 7 },
  };

  const { size: svgSize, radius: r, stroke } = sizes[size] || sizes.md;
  const actualStroke = strokeWidth || stroke;
  const actualCircumference = 2 * Math.PI * r;
  const actualOffset = actualCircumference - (percentage / 100) * actualCircumference;

  const variants = {
    default: 'text-[var(--brand-orange)]',
    success: 'text-green-500',
    warning: 'text-amber-500',
    danger: 'text-red-500',
    info: 'text-blue-500',
  };

  return (
    <div ref={ref} className={`inline-flex flex-col items-center ${className}`} {...props}>
      <svg width={svgSize} height={svgSize} className="transform -rotate-90">
        <circle
          cx={svgSize / 2}
          cy={svgSize / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={actualStroke}
          className="text-[var(--border)]"
        />
        <circle
          cx={svgSize / 2}
          cy={svgSize / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={actualStroke}
          strokeLinecap="round"
          strokeDasharray={actualCircumference}
          strokeDashoffset={actualOffset}
          className={`${variants[variant]} transition-all duration-500 ease-out`}
          style={{ transformOrigin: 'center' }}
        />
      </svg>
      {(showValue || label) && (
        <div className="flex flex-col items-center mt-2">
          {showValue && (
            <span className="font-mono font-semibold text-[var(--text-primary)]">
              {percentage.toFixed(0)}%
            </span>
          )}
          {label && (
            <span className="text-xs text-[var(--text-secondary)]">{label}</span>
          )}
        </div>
      )}
    </div>
  );
});

CircularProgress.displayName = 'CircularProgress';

export const StepProgress = ({ 
  steps = [], 
  currentStep = 0, 
  variant = 'default',
  size = 'md',
  className = '',
  showLabels = true,
  ...props 
}) => {
  const sizes = {
    sm: { dot: 'w-6 h-6', line: 'w-16', label: 'text-xs', icon: 'w-3 h-3' },
    md: { dot: 'w-8 h-8', line: 'w-24', label: 'text-sm', icon: 'w-4 h-4' },
    lg: { dot: 'w-10 h-10', line: 'w-32', label: 'text-base', icon: 'w-5 h-5' },
  };

  const { dot, line, label, icon: iconSize } = sizes[size] || sizes.md;

  const variants = {
    default: { active: 'bg-[var(--brand-orange)]', completed: 'bg-green-500', pending: 'bg-[var(--border)]' },
    success: { active: 'bg-green-500', completed: 'bg-green-500', pending: 'bg-[var(--border)]' },
    warning: { active: 'bg-amber-500', completed: 'bg-amber-500', pending: 'bg-[var(--border)]' },
  };

  const { active, completed, pending } = variants[variant] || variants.default;

  return (
    <div className={`flex items-start ${className}`} {...props} role="list" aria-label="Progress steps">
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;
        const isLast = index === steps.length - 1;

        return (
          <div key={index} className="flex flex-col items-center" role="listitem">
            <div className="relative flex items-center">
              <div
                className={`
                  ${dot} rounded-full border-2 flex items-center justify-center
                  transition-all duration-300
                  ${isCompleted ? completed : isCurrent ? active : pending}
                  ${isCompleted || isCurrent ? 'border-transparent' : 'border-[var(--border)]'}
                `}
              >
                {isCompleted && (
                  <svg className={`${iconSize} text-white`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {isCurrent && !isCompleted && (
                  <span className={`${iconSize} text-white font-bold`}>
                    {index + 1}
                  </span>
                )}
                {!isCompleted && !isCurrent && (
                  <span className={`${iconSize} text-[var(--text-muted)] font-medium`}>
                    {index + 1}
                  </span>
                )}
              </div>
              {!isLast && (
                <div
                  className={`
                    absolute left-1/2 ${line} h-0.5 -ml-px
                    ${index < currentStep ? completed : pending}
                  `}
                />
              )}
            </div>
            {showLabels && step.label && (
              <span className={`mt-2 ${label} font-medium text-center max-w-[100px] ${
                isCurrent ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
              }`}>
                {step.label}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const SkeletonProgress = ({ size = 'md', className = '', ...props }) => {
  const sizes = {
    xs: 'h-1',
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
    xl: 'h-4',
  };

  return (
    <div className={className} {...props}>
      <div className={`${sizes[size]} rounded-full bg-[var(--bg-app)] overflow-hidden`}>
        <div className="h-full bg-[var(--border)] animate-pulse rounded-full" style={{ width: '60%' }} />
      </div>
    </div>
  );
};