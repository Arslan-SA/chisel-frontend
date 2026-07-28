import { forwardRef, useId, useState, useRef, useEffect } from 'react';
import { ChevronDown, X, Search, Check } from 'lucide-react';

export const Dropdown = ({ 
  trigger, 
  items, 
  align = 'right', 
  width = 'auto',
  className = '',
  closeOnSelect = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) &&
          triggerRef.current && !triggerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleItemClick = (item) => {
    item.onClick?.(item);
    if (closeOnSelect) {
      setIsOpen(false);
    }
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <div
        ref={triggerRef}
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1.5"
      >
        {trigger}
        <ChevronDown className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      {isOpen && (
        <div
          className={`
            absolute z-50 mt-1.5 min-w-[160px] max-w-[320px]
            bg-[var(--bg-card)] border border-[var(--border)] rounded-lg shadow-lg
            py-1 overflow-hidden animate-slide-down
            ${align === 'right' ? 'right-0' : 'left-0'}
            ${width === 'trigger' ? 'w-full' : width !== 'auto' ? `w-[${width}]` : ''}
            ${className}
          `}
          role="menu"
        >
          {items.map((item, index) => {
            if (item.type === 'divider') {
              return <div key={`divider-${index}`} className="h-px bg-[var(--border)] my-1" role="separator" />;
            }
            if (item.type === 'header') {
              return (
                <div key={`header-${index}`} className="px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                  {item.label}
                </div>
              );
            }
            return (
              <button
                key={index}
                onClick={() => handleItemClick(item)}
                className={`
                  w-full px-3 py-2 text-sm text-left flex items-center gap-2
                  transition-colors
                  ${item.disabled 
                    ? 'text-[var(--text-muted)] cursor-not-allowed' 
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)]'
                  }
                  ${item.danger ? 'text-red-600 hover:bg-red-50' : ''}
                `}
                role="menuitem"
                disabled={item.disabled}
              >
                {item.icon && <span className="w-4 h-4 flex-shrink-0">{item.icon}</span>}
                <span className="flex-1">{item.label}</span>
                {item.shortcut && (
                  <span className="text-xs text-[var(--text-muted)] font-mono">{item.shortcut}</span>
                )}
                {item.badge && (
                  <span className={`px-1.5 py-0.5 text-xs rounded-full ${item.badgeVariant || 'bg-[var(--bg-app)] text-[var(--text-muted)]'}`}>
                    {item.badge}
                  </span>
                )}
                {item.checked && <Check className="w-4 h-4 text-[var(--brand-orange)] flex-shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const DropdownMenu = ({ 
  children, 
  trigger, 
  align = 'right',
  className = '',
  ...props 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) &&
          triggerRef.current && !triggerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block" ref={dropdownRef} {...props}>
      <div
        ref={triggerRef}
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1.5"
      >
        {trigger}
        <ChevronDown className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      {isOpen && (
        <div
          className={`
            absolute z-50 mt-1.5 min-w-[160px] max-w-[320px]
            bg-[var(--bg-card)] border border-[var(--border)] rounded-lg shadow-lg
            py-1 overflow-hidden animate-slide-down
            ${align === 'right' ? 'right-0' : 'left-0'}
            ${className}
          `}
          role="menu"
        >
          {children}
        </div>
      )}
    </div>
  );
};

export const DropdownItem = ({ 
  children, 
  onClick, 
  disabled = false,
  danger = false,
  icon,
  shortcut,
  badge,
  badgeVariant,
  checked,
  className = '',
  ...props 
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`
      w-full px-3 py-2 text-sm text-left flex items-center gap-2
      transition-colors
      ${disabled 
        ? 'text-[var(--text-muted)] cursor-not-allowed' 
        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)]'
      }
      ${danger ? 'text-red-600 hover:bg-red-50' : ''}
      ${className}
    `}
    role="menuitem"
    {...props}
  >
    {icon && <span className="w-4 h-4 flex-shrink-0">{icon}</span>}
    <span className="flex-1">{children}</span>
    {shortcut && <span className="text-xs text-[var(--text-muted)] font-mono">{shortcut}</span>}
    {badge && (
      <span className={`px-1.5 py-0.5 text-xs rounded-full ${badgeVariant || 'bg-[var(--bg-app)] text-[var(--text-muted)]'}`}>
        {badge}
      </span>
    )}
    {checked && <Check className="w-4 h-4 text-[var(--brand-orange)] flex-shrink-0" />}
  </button>
);

export const DropdownDivider = () => (
  <div className="h-px bg-[var(--border)] my-1" role="separator" />
);

export const DropdownHeader = ({ children, className = '' }) => (
  <div className={`px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider ${className}`}>
    {children}
  </div>
);

export const DropdownTrigger = ({ children, className = '', ...props }) => (
  <button
    className={`
      inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-[var(--text-secondary)]
      bg-white border border-[var(--border)] rounded-md
      hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)]
      focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)] focus:border-transparent
      transition-colors
      ${className}
    `}
    type="button"
    {...props}
  >
    {children}
    <ChevronDown className="w-4 h-4 text-[var(--text-muted)]" />
  </button>
);

export const SelectDropdown = forwardRef((
  { 
    options = [], 
    value, 
    onChange, 
    placeholder = 'Select...',
    searchable = false,
    clearable = false,
    disabled = false,
    className = '',
    label,
    error,
    hint,
    required = false,
    name,
    ...props 
  }, ref
) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const generatedId = useId();
  const id = props.id || generatedId;

  const filteredOptions = options.filter(opt => {
    const optLabel = opt.label || opt;
    return optLabel.toLowerCase().includes(searchTerm.toLowerCase());
  });

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) &&
          triggerRef.current && !triggerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (val) => {
    onChange?.(val);
    setIsOpen(false);
    setSearchTerm('');
  };

  const displayValue = options.find(o => (o.value !== undefined ? o.value : o) === value);
  const displayLabel = displayValue ? (displayValue.label || displayValue) : placeholder;

  return (
    <div className={`w-full ${className}`} ref={dropdownRef}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>}
        </label>
      )}
      <button
        ref={triggerRef}
        type="button"
        id={id}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-invalid={error ? 'true' : 'false'}
        className={`
          w-full text-left px-3 py-2 text-sm bg-white border rounded-md transition-all duration-150
          ${error 
            ? 'border-red-500 focus:ring-2 focus:ring-red-500 focus:border-transparent' 
            : 'border-[var(--border)] focus:ring-2 focus:ring-[var(--brand-orange)] focus:border-transparent'
          }
          ${disabled ? 'bg-[var(--bg-app)] cursor-not-allowed' : 'hover:border-[var(--brand-orange)]/50'}
        `}
      >
        <div className="flex items-center justify-between">
          <span className={`${value ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'} truncate`}>
            {displayLabel}
          </span>
          <div className="flex items-center gap-2 ml-2">
            {clearable && value && !disabled && (
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onChange?.(''); setIsOpen(false); }}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <ChevronDown className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </div>
        </div>
      </button>

      {isOpen && !disabled && (
        <div
          className="absolute z-50 mt-1 w-full max-h-60 overflow-auto bg-[var(--bg-card)] border border-[var(--border)] rounded-md shadow-lg animate-slide-down"
          role="listbox"
        >
          {searchable && (
            <div className="p-2 border-b border-[var(--border)] sticky top-0 bg-[var(--bg-card)]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => { e.stopPropagation(); setSearchTerm(e.target.value); }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full pl-10 pr-3 py-1.5 text-sm border border-[var(--border)] rounded focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]"
                />
              </div>
            </div>
          )}
          {filteredOptions.length === 0 ? (
            <div className="px-3 py-4 text-center text-sm text-[var(--text-muted)]">
              {searchable ? 'No matching options' : 'No options available'}
            </div>
          ) : (
            filteredOptions.map((option) => {
              const val = option.value !== undefined ? option.value : option;
              const lbl = option.label || option;
              const selected = value === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleSelect(val)}
                  onMouseDown={(e) => e.preventDefault()}
                  role="option"
                  aria-selected={selected}
                  className={`
                    w-full px-3 py-2 text-sm text-left flex items-center gap-2
                    ${selected ? 'bg-[var(--brand-orange-light)] text-[var(--brand-orange)]' : 'text-[var(--text-primary)] hover:bg-[var(--bg-app)]'}
                  `}
                >
                  {selected && <Check className="w-4 h-4 flex-shrink-0" />}
                  <span className="truncate flex-1">{lbl}</span>
                </button>
              );
            })
          )}
        </div>
      )}
      {error && <p className="mt-1.5 text-sm text-red-500" role="alert">{error}</p>}
      {hint && !error && <p className="mt-1.5 text-sm text-[var(--text-muted)]">{hint}</p>}
    </div>
  );
});

SelectDropdown.displayName = 'SelectDropdown';