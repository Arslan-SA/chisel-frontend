import { forwardRef, Children, isValidElement, cloneElement } from 'react';

export const Button = forwardRef((
  { 
    children, 
    variant = 'primary', 
    size = 'md', 
    className = '', 
    leftIcon, 
    rightIcon, 
    loading = false, 
    disabled = false,
    fullWidth = false,
    type = 'button',
    ...props 
  }, ref
) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-medium rounded-md transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-[var(--brand-orange)] text-white border border-[var(--brand-orange)] hover:bg-[var(--brand-orange)]/90 focus:ring-[var(--brand-orange)]',
    secondary: 'bg-white text-[var(--text-primary)] border border-[var(--border)] hover:bg-[var(--bg-app)] focus:ring-[var(--brand-orange)]',
    outline: 'bg-transparent text-[var(--text-primary)] border border-[var(--border)] hover:bg-[var(--bg-app)] focus:ring-[var(--brand-orange)]',
    ghost: 'bg-transparent text-[var(--text-secondary)] border border-transparent hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)] focus:ring-[var(--brand-orange)]',
    danger: 'bg-red-600 text-white border border-red-600 hover:bg-red-700 focus:ring-red-500',
    success: 'bg-green-600 text-white border border-green-600 hover:bg-green-700 focus:ring-green-500',
    link: 'bg-transparent text-[var(--brand-orange)] border border-transparent hover:underline focus:ring-[var(--brand-orange)]',
  };

  const sizes = {
    xs: 'px-2.5 py-1.5 text-xs gap-1',
    sm: 'px-3 py-1.5 text-sm gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-6 py-2.5 text-base gap-2',
    xl: 'px-8 py-3 text-lg gap-2.5',
  };

  const iconSizes = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
    xl: 'w-5 h-5',
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {loading && (
        <svg 
          className={`animate-spin ${iconSizes[size]}`} 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24" 
          strokeWidth={2} 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 4v12m-4-8h4m0 0h4m-4 0v4M4 12h16" />
        </svg>
      )}
      {!loading && leftIcon && (
        <span className={`flex-shrink-0 ${iconSizes[size]}`}>
          {leftIcon}
        </span>
      )}
      <span>{children}</span>
      {!loading && rightIcon && (
        <span className={`flex-shrink-0 ${iconSizes[size]}`}>
          {rightIcon}
        </span>
      )}
    </button>
  );
});

Button.displayName = 'Button';

export const IconButton = forwardRef((
  { 
    children, 
    variant = 'ghost', 
    size = 'md', 
    className = '', 
    loading = false, 
    disabled = false,
    'aria-label': ariaLabel,
    ...props 
  }, ref
) => {
  const sizes = {
    xs: 'p-1.5',
    sm: 'p-2',
    md: 'p-2',
    lg: 'p-2.5',
    xl: 'p-3',
  };

  const iconSizes = {
    xs: 'w-3.5 h-3.5',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-5 h-5',
    xl: 'w-6 h-6',
  };

  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      className={`
        inline-flex items-center justify-center rounded-md transition-all duration-150
        focus:outline-none focus:ring-2 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${sizes[size]} ${className}
      `}
      {...props}
    >
      {loading ? (
        <svg 
          className={`animate-spin ${iconSizes[size]}`} 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24" 
          strokeWidth={2} 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 4v12m-4-8h4m0 0h4m-4 0v4M4 12h16" />
        </svg>
      ) : (
        children
      )}
    </button>
  );
});

IconButton.displayName = 'IconButton';

export const ButtonGroup = ({ children, className = '', vertical = false, ...props }) => (
  <div 
    className={`inline-flex ${vertical ? 'flex-col' : ''} ${className}`} 
    role="group" 
    {...props}
  >
    {Children.map(children, (child, index) => {
      if (!isValidElement(child)) return child;
      return cloneElement(child, {
        className: `${child.props.className || ''} ${vertical ? 'rounded-none' : index === 0 ? 'rounded-r-none' : index === Children.count(children) - 1 ? 'rounded-l-none' : 'rounded-none'}`,
      });
    })}
  </div>
);

export const SplitButton = ({ 
  children, 
  dropdown, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false,
  loading = false,
  'aria-label': ariaLabel,
  ...props 
}) => {
  return (
    <div className="inline-flex" role="group">
      <Button 
        variant={variant} 
        size={size} 
        disabled={disabled}
        loading={loading}
        className={`${className} rounded-r-none`}
        {...props}
      >
        {children}
      </Button>
      <Button
        variant={variant}
        size={size}
        disabled={disabled}
        className={`${className} rounded-l-none px-3`}
        aria-label={ariaLabel || 'Open menu'}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </Button>
    </div>
  );
};

export const ToggleButton = forwardRef((
  { 
    pressed = false, 
    children, 
    variant = 'outline', 
    size = 'md', 
    className = '', 
    disabled = false,
    'aria-label': ariaLabel,
    ...props 
  }, ref
) => {
  const variants = {
    outline: 'bg-transparent border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-app)]',
    primary: 'bg-[var(--bg-app)] border border-[var(--border)] text-[var(--text-secondary)]',
    ghost: 'bg-transparent border border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-app)]',
  };

  const pressedVariants = {
    outline: 'bg-[var(--brand-orange)] border-[var(--brand-orange)] text-white',
    primary: 'bg-[var(--brand-orange)] border-[var(--brand-orange)] text-white',
    ghost: 'bg-[var(--brand-orange-light)] text-[var(--brand-orange)]',
  };

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-pressed={pressed}
      aria-label={ariaLabel}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2 font-medium rounded-md transition-all duration-150
        focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)] focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]} ${pressed ? pressedVariants[variant] : ''} ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
});

ToggleButton.displayName = 'ToggleButton';

export const FloatingActionButton = ({ 
  children, 
  variant = 'primary', 
  size = 'lg', 
  className = '', 
  position = 'bottom-right',
  ...props 
}) => {
  const positions = {
    'bottom-right': 'fixed bottom-6 right-6',
    'bottom-left': 'fixed bottom-6 left-6',
    'top-right': 'fixed top-6 right-6',
    'top-left': 'fixed top-6 left-6',
  };

  return (
    <Button
      variant={variant}
      size={size}
      className={`${positions[position]} z-50 shadow-lg ${className}`}
      {...props}
    >
      {children}
    </Button>
  );
};

