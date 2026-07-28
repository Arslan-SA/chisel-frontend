import { forwardRef } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';

export const Select = forwardRef((
  { 
    label, 
    error, 
    hint, 
    options = [], 
    placeholder = 'Select...',
    fullWidth = true,
    className = '',
    id: providedId,
    disabled = false,
    required = false,
    multiple = false,
    searchable = false,
    clearable = false,
    ...props 
  }, ref
) => {
  const generatedId = useId();
  const id = providedId || generatedId;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(' ') || undefined;
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const selectRef = useRef(null);
  const dropdownRef = useRef(null);

  const filteredOptions = options.filter(opt => {
    const label = opt.label || opt;
    return label.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      selectRef.current?.focus();
    } else if (e.key === 'Enter' && isOpen) {
      e.preventDefault();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIsOpen(true);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIsOpen(true);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target) &&
          dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (value) => {
    if (multiple) {
      const newValues = Array.isArray(props.value) ? [...props.value] : [];
      if (newValues.includes(value)) {
        props.onChange?.(newValues.filter(v => v !== value));
      } else {
        props.onChange?.([...newValues, value]);
      }
    } else {
      props.onChange?.(value);
      setIsOpen(false);
    }
  };

  const isSelected = (value) => {
    if (multiple) {
      return Array.isArray(props.value) && props.value.includes(value);
    }
    return props.value === value;
  };

  return (
    <div className={`${fullWidth ? 'w-full' : ''} ${className}`} ref={selectRef}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          id={id}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-describedby={describedBy}
          aria-invalid={error ? 'true' : 'false'}
          className={`
            w-full text-left px-3 py-2 text-sm text-[var(--text-primary)] bg-white border rounded-md
            transition-all duration-150 appearance-none
            ${error 
              ? 'border-red-500 focus:ring-2 focus:ring-red-500 focus:border-transparent' 
              : 'border-[var(--border)] focus:ring-2 focus:ring-[var(--brand-orange)] focus:border-transparent'
            }
            ${disabled ? 'bg-[var(--bg-app)] cursor-not-allowed' : 'hover:border-[var(--brand-orange)]/50'}
          `}
        >
          <div className="flex items-center justify-between">
            <div className="flex-1 flex items-center gap-2 min-w-0">
              {multiple && Array.isArray(props.value) && props.value.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {props.value.map((val, i) => {
                    const opt = options.find(o => (o.value !== undefined ? o.value : o) === val);
                    return (
                      <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 bg-[var(--brand-orange-light)] text-[var(--brand-orange)] text-xs rounded">
                        {opt?.label || val}
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); handleSelect(val); }}
                          className="hover:text-[var(--brand-orange)]/70"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    );
                  })}
                </div>
              ) : (
                <span className={props.value ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}>
                  {props.value ? (
                    multiple 
                      ? options.find(o => (o.value !== undefined ? o.value : o) === props.value)?.label || props.value
                      : options.find(o => (o.value !== undefined ? o.value : o) === props.value)?.label || props.value
                  ) : placeholder}
                </span>
              )}
              {clearable && props.value && !disabled && !multiple && (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); props.onChange?.(''); setIsOpen(false); }}
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <ChevronDown className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </div>
        </button>

        {isOpen && !disabled && (
          <div
            ref={dropdownRef}
            className="absolute z-50 mt-1 w-full max-h-60 overflow-auto bg-[var(--bg-card)] border border-[var(--border)] rounded-md shadow-lg animate-slide-down"
            role="listbox"
            aria-label={label}
          >
            {searchable && (
              <div className="p-2 border-b border-[var(--border)] sticky top-0 bg-[var(--bg-card)]">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full px-3 py-1.5 text-sm border border-[var(--border)] rounded focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]"
                />
              </div>
            )}
            {filteredOptions.length === 0 ? (
              <div className="px-3 py-4 text-center text-sm text-[var(--text-muted)]">
                {searchable ? 'No matching options' : 'No options available'}
              </div>
            ) : (
              filteredOptions.map((option, index) => {
                const value = option.value !== undefined ? option.value : option;
                const label = option.label || option;
                const disabled = option.disabled;
                const selected = isSelected(value);
                
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => !disabled && handleSelect(value)}
                    onMouseDown={(e) => e.preventDefault()}
                    disabled={disabled}
                    role="option"
                    aria-selected={selected}
                    className={`
                      w-full px-3 py-2 text-sm text-left flex items-center gap-2
                      transition-colors
                      ${disabled ? 'text-[var(--text-muted)] cursor-not-allowed' : ''}
                      ${selected 
                        ? 'bg-[var(--brand-orange-light)] text-[var(--brand-orange)]' 
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-app)]'
                      }
                    `}
                  >
                    {multiple && (
                      <svg 
                        className={`w-4 h-4 flex-shrink-0 ${selected ? 'text-[var(--brand-orange)]' : 'text-[var(--text-muted)]'}`}
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2"
                      >
                        {selected ? (
                          <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                        ) : (
                          <rect x="3" y="3" width="18" height="18" rx="2" />
                        )}
                      </svg>
                    )}
                    <span className="truncate">{label}</span>
                    {option.description && !selected && (
                      <span className="text-xs text-[var(--text-muted)] ml-auto">{option.description}</span>
                    )}
                  </button>
                );
              })}
            )}
          </div>
        )}
      </div>
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-sm text-[var(--text-muted)]">
          {hint}
        </p>
      )}
    </div>
  );
});

Select.displayName = 'Select';

import { useId, useState, useRef, useEffect } from 'react';

export const Checkbox = forwardRef((
  { 
    label, 
    className = '', 
    disabled = false,
    indeterminate = false,
    ...props 
  }, ref
) => {
  const generatedId = useId();
  const id = props.id || generatedId;

  return (
    <label className="inline-flex items-start gap-3 cursor-pointer" htmlFor={id}>
      <input
        ref={ref}
        type="checkbox"
        id={id}
        disabled={disabled}
        aria-invalid={props['aria-invalid']}
        className={`
          mt-0.5 w-4 h-4 rounded border-2 transition-all duration-150
          bg-white
          ${indeterminate ? 'bg-[var(--brand-orange)] border-[var(--brand-orange)]' : ''}
          ${!indeterminate && props.checked ? 'bg-[var(--brand-orange)] border-[var(--brand-orange)]' : 'border-[var(--border)]'}
          focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)] focus:ring-offset-2
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-[var(--brand-orange)]/50'}
        `}
        {...props}
      />
      {label && (
        <span className={`text-sm ${disabled ? 'text-[var(--text-muted)]' : 'text-[var(--text-primary)]'}`}>
          {label}
        </span>
      )}
    </label>
  );
});

Checkbox.displayName = 'Checkbox';

export const RadioGroup = ({ 
  label, 
  options = [], 
  name, 
  value, 
  onChange, 
  className = '', 
  direction = 'vertical',
  error,
  hint,
  required = false,
  disabled = false,
  ...props 
}) => {
  return (
    <fieldset className={`w-full ${className}`} disabled={disabled} {...props}>
      {label && (
        <legend className="block text-sm font-medium text-[var(--text-primary)] mb-2">
          {label}
          {required && <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>}
        </legend>
      )}
      <div className={direction === 'horizontal' ? 'flex gap-6' : 'space-y-2'}>
        {options.map((option, index) => {
          const optionValue = option.value !== undefined ? option.value : option;
          const optionLabel = option.label || option;
          const optionDisabled = option.disabled || disabled;
          const checked = value === optionValue;

          return (
            <label key={index} className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={name}
                value={optionValue}
                checked={checked}
                onChange={(e) => onChange?.(e.target.value)}
                disabled={optionDisabled}
                className={`
                  w-4 h-4 text-[var(--brand-orange)] border-2 transition-all duration-150
                  ${checked ? 'border-[var(--brand-orange)]' : 'border-[var(--border)]'}
                  focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)] focus:ring-offset-2
                  ${optionDisabled ? 'opacity-50 cursor-not-allowed' : ''}
                `}
              />
              <span className={`text-sm ${optionDisabled ? 'text-[var(--text-muted)]' : 'text-[var(--text-primary)]'}`}>
                {optionLabel}
              </span>
            </label>
          );
        })}
      </div>
      {error && <p className="mt-1.5 text-sm text-red-500" role="alert">{error}</p>}
      {hint && !error && <p className="mt-1.5 text-sm text-[var(--text-muted)]">{hint}</p>}
    </fieldset>
  );
};

export const Switch = forwardRef((
  { 
    label, 
    checked = false, 
    onChange, 
    disabled = false,
    className = '',
    id: providedId,
    required = false,
    ...props 
  }, ref
) => {
  const generatedId = useId();
  const id = providedId || generatedId;

  return (
    <label className="inline-flex items-center gap-3 cursor-pointer" htmlFor={id}>
      <input
        ref={ref}
        type="checkbox"
        id={id}
        role="switch"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        disabled={disabled}
        required={required}
        className={`
          relative w-11 h-6 rounded-full border-2 transition-all duration-200
          appearance-none cursor-pointer
          ${checked ? 'bg-[var(--brand-orange)] border-[var(--brand-orange)]' : 'bg-[var(--bg-app)] border-[var(--border)]'}
          focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)] focus:ring-offset-2
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:bg-white after:rounded-full after:shadow-sm after:transition-transform
          ${checked ? 'after:translate-x-5' : ''}
        `}
        {...props}
      />
      {label && (
        <span className={`text-sm ${disabled ? 'text-[var(--text-muted)]' : 'text-[var(--text-primary)]'}`}>
          {label}
        </span>
      )}
    </label>
  );
});

Switch.displayName = 'Switch';

export const Label = ({ children, className = '', required = false, htmlFor, ...props }) => (
  <label htmlFor={htmlFor} className={`block text-sm font-medium text-[var(--text-primary)] ${className}`} {...props}>
    {children}
    {required && <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>}
  </label>
);

export const FormField = ({ 
  label, 
  error, 
  hint, 
  children, 
  required = false, 
  className = '',
  id: providedId 
}) => {
  const generatedId = useId();
  const id = providedId || generatedId;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>}
        </label>
      )}
      {children}
      {error && <p id={errorId} className="mt-1.5 text-sm text-red-500" role="alert">{error}</p>}
      {hint && !error && <p id={hintId} className="mt-1.5 text-sm text-[var(--text-muted)]">{hint}</p>}
    </div>
  );
};