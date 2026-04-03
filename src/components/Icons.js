// Professional inline SVG icons — no external dependencies needed

export function IconEye({ size = 18, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    </span>
  );
}

export function IconHeart({ filled = false, size = 18, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'}>
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </span>
  );
}

export function IconAlertTriangle({ size = 16, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    </span>
  );
}

export function IconCheck({ size = 14, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </span>
  );
}

export function IconUser({ size = 16, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    </span>
  );
}

export function IconCalendar({ size = 16, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    </span>
  );
}

export function IconClock({ size = 16, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    </span>
  );
}

export function IconStar({ size = 14, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24" fill="currentColor">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    </span>
  );
}

export function IconTarget({ size = 18, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    </span>
  );
}

export function IconFileText({ size = 18, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    </span>
  );
}

export function IconBarChart({ size = 18, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24">
        <line x1="12" y1="20" x2="12" y2="10" />
        <line x1="18" y1="20" x2="18" y2="4" />
        <line x1="6" y1="20" x2="6" y2="16" />
      </svg>
    </span>
  );
}

export function IconMegaphone({ size = 18, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    </span>
  );
}

export function IconRefresh({ size = 18, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24">
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
      </svg>
    </span>
  );
}

export function IconMenu({ size = 20, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24">
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    </span>
  );
}

export function IconX({ size = 20, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    </span>
  );
}

export function IconArrowLeft({ size = 16, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24">
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
      </svg>
    </span>
  );
}

export function IconUpload({ size = 20, className = '' }) {
  return (
    <span className={`icon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
    </span>
  );
}
