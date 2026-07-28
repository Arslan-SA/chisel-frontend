import { User } from 'lucide-react';

const avatarColors = [
  'bg-red-500', 'bg-orange-500', 'bg-amber-500', 'bg-green-500',
  'bg-emerald-500', 'bg-teal-500', 'bg-cyan-500', 'bg-sky-500',
  'bg-blue-500', 'bg-indigo-500', 'bg-violet-500', 'bg-purple-500',
  'bg-fuchsia-500', 'bg-pink-500', 'bg-rose-500',
];

export const getColorFromName = (name) => {
  if (!name) return avatarColors[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return avatarColors[Math.abs(hash) % avatarColors.length];
};

export const getInitials = (name) => {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export const Avatar = ({ 
  src, 
  alt, 
  name, 
  initials,
  size = 'md',
  shape = 'circle',
  status,
  statusPosition = 'bottom-right',
  className = '',
  ...props 
}) => {
  const sizeClasses = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
    '2xl': 'w-20 h-20 text-2xl',
  };

  const shapeClasses = {
    circle: 'rounded-full',
    square: 'rounded-lg',
    rounded: 'rounded-md',
  };

  const statusSizeClasses = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3',
    xl: 'w-3.5 h-3.5',
    '2xl': 'w-4 h-4',
  };

  const statusPositionClasses = {
    'bottom-right': 'bottom-0 right-0',
    'bottom-left': 'bottom-0 left-0',
    'top-right': 'top-0 right-0',
    'top-left': 'top-0 left-0',
  };

  const statusColors = {
    online: 'bg-green-500',
    busy: 'bg-red-500',
    away: 'bg-yellow-500',
    offline: 'bg-gray-400',
  };

  const getInitials = (str) => {
  const parts = str.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const getColorFromName = (str) => {
  const colors = [
    'bg-red-500', 'bg-orange-500', 'bg-amber-500', 'bg-green-500',
    'bg-emerald-500', 'bg-teal-500', 'bg-cyan-500', 'bg-sky-500',
    'bg-blue-500', 'bg-indigo-500', 'bg-violet-500', 'bg-purple-500',
    'bg-fuchsia-500', 'bg-pink-500', 'bg-rose-500',
  ];
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

const displayInitials = initials || getInitials(name || '');
const bgColor = getColorFromName(name || '');

  return (
    <div className={`relative inline-flex shrink-0 ${className}`} {...props}>
      {src ? (
        <img
          src={src}
          alt={alt || name || 'Avatar'}
          className={`${sizeClasses[size]} ${shapeClasses[shape]} object-cover`}
        />
      ) : (
        <div
          className={`${sizeClasses[size]} ${shapeClasses[shape]} ${bgColor} flex items-center justify-center font-medium text-white select-none`}
          aria-label={name || 'User avatar'}
        >
          {displayInitials}
        </div>
      )}
      
      {status && (
        <span
          className={`
            absolute rounded-full border-2 border-white
            ${statusSizeClasses[size]}
            ${statusPositionClasses[statusPosition]}
            ${statusColors[status] || statusColors.offline}
          `}
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  );
};

export const AvatarGroup = ({ 
  children, 
  max = 5, 
  overlap = -8, 
  className = '',
  size = 'md',
  ...props 
}) => {
  const kids = Array.isArray(children) ? children : [children];
  const visible = kids.slice(0, max);
  const remaining = kids.length - max;

  return (
    <div className={`flex ${className}`} {...props}>
      {visible.map((child, index) => (
        <div
          key={child.key || index}
          className="relative z-10"
          style={{ zIndex: visible.length - index, marginLeft: index > 0 ? overlap : 0 }}
        >
          {child}
        </div>
      ))}
      {remaining > 0 && (
        <div
          className={`relative z-0 ml-${Math.abs(overlap)} flex items-center justify-center border-2 border-white`}
          style={{ 
            zIndex: 0,
            ...({ 
              xs: { width: 24, height: 24, fontSize: '0.625rem' },
              sm: { width: 32, height: 32, fontSize: '0.75rem' },
              md: { width: 40, height: 40, fontSize: '1rem' },
              lg: { width: 48, height: 48, fontSize: '1.125rem' },
              xl: { width: 64, height: 64, fontSize: '1.25rem' },
              '2xl': { width: 80, height: 80, fontSize: '1.5rem' },
            }[size])
          }}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
};

export const AvatarStack = ({ 
  avatars = [], 
  max = 4, 
  size = 'md',
  className = '',
  ...props 
}) => {
  const visible = avatars.slice(0, max);
  const remaining = avatars.length - max;

  return (
    <div className={`flex ${className}`} {...props}>
      {visible.map((avatar, index) => (
        <Avatar
          key={avatar.id || index}
          src={avatar.src}
          alt={avatar.alt}
          name={avatar.name}
          initials={avatar.initials}
          size={size}
          status={avatar.status}
          className="relative z-10 border-2 border-white"
          style={{ marginLeft: index > 0 ? -8 : 0, zIndex: visible.length - index }}
        />
      ))}
      {remaining > 0 && (
        <div
          className="relative z-0 ml-2 flex items-center justify-center border-2 border-white rounded-full bg-[var(--bg-app)] text-[var(--text-muted)] font-medium"
          style={{ 
            ...({ 
              xs: { width: 24, height: 24 },
              sm: { width: 32, height: 32 },
              md: { width: 40, height: 40 },
              lg: { width: 48, height: 48 },
              xl: { width: 64, height: 64 },
              '2xl': { width: 80, height: 80 },
            }[size])
          }}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
};

export const UserAvatar = ({ user, ...props }) => {
  if (!user) return <Avatar name="Unknown" {...props} />;
  
  return (
    <Avatar
      src={user.avatar || user.image}
      name={user.name}
      initials={user.initials}
      status={user.status}
      {...props}
    />
  );
};