import { forwardRef } from 'react';

export const Card = forwardRef(({ 
  children, 
  className = '', 
  variant = 'default',
  padding = 'md',
  hover = false,
  ...props 
}, ref) => {
  const variants = {
    default: 'bg-[var(--bg-card)] border border-[var(--border)] shadow-sm',
    elevated: 'bg-[var(--bg-card)] border border-[var(--border)] shadow-md',
    outlined: 'bg-transparent border-2 border-[var(--border)]',
    ghost: 'bg-transparent border-none shadow-none',
  };

  const paddings = {
    none: '',
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-6',
    xl: 'p-8',
  };

  return (
    <div
      ref={ref}
      className={`rounded-lg ${variants[variant]} ${paddings[padding]} ${hover ? 'hover:shadow-md transition-shadow cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';

export const CardHeader = forwardRef(({ 
  children, 
  className = '', 
  divider = false,
  ...props 
}, ref) => (
  <div
    ref={ref}
    className={`px-5 py-4 ${divider ? 'border-b border-[var(--border)]' : ''} ${className}`}
    {...props}
  >
    {children}
  </div>
));

CardHeader.displayName = 'CardHeader';

export const CardBody = forwardRef(({ 
  children, 
  className = '', 
  ...props 
}, ref) => (
  <div
    ref={ref}
    className={`p-5 ${className}`}
    {...props}
  >
    {children}
  </div>
));

CardBody.displayName = 'CardBody';

export const CardFooter = forwardRef(({ 
  children, 
  className = '', 
  divider = true,
  ...props 
}, ref) => (
  <div
    ref={ref}
    className={`px-5 py-4 ${divider ? 'border-t border-[var(--border)]' : ''} bg-[var(--bg-app)]/50 rounded-b-lg ${className}`}
    {...props}
  >
    {children}
  </div>
));

CardFooter.displayName = 'CardFooter';

export const CardTitle = ({ children, className = '', ...props }) => (
  <h3 className={`text-lg font-semibold text-[var(--text-primary)] ${className}`} {...props}>
    {children}
  </h3>
);

export const CardDescription = ({ children, className = '', ...props }) => (
  <p className={`text-sm text-[var(--text-secondary)] mt-1 ${className}`} {...props}>
    {children}
  </p>
);