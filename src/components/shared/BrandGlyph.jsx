function BrandGlyph({ variant = 'spark' }) {
  if (variant === 'route') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M5 6h9a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="5" cy="6" r="2" fill="currentColor" />
        <circle cx="19" cy="18" r="2" fill="currentColor" />
      </svg>
    )
  }

  if (variant === 'shield') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 3l7 3v5c0 5-2.8 8.6-7 10-4.2-1.4-7-5-7-10V6l7-3z" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M9.5 12.2l1.8 1.8 3.4-3.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }

  if (variant === 'clock') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 8v4l2.8 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }

  if (variant === 'verify') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="4.5" y="4.5" width="15" height="15" rx="3" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M8.7 12.1l2.1 2.2 4.4-4.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }

  if (variant === 'wallet') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M4 8h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M4 8l12-3.5a2 2 0 0 1 2.5 1.3l.4 1.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="16.5" cy="13" r="1" fill="currentColor" />
      </svg>
    )
  }

  if (variant === 'gift') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="4" y="10" width="16" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M4 10h16M12 10v10M8.2 8.5c0-1.6 1.3-2.4 2.6-1.5L12 8l1.2-1c1.3-.9 2.6-.1 2.6 1.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    )
  }

  if (variant === 'leaf') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M19 5c-7 0-12 4.3-12 10a4 4 0 0 0 4 4c5.7 0 9-5.2 8-14z" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M9 15c2-2 4.4-3.5 7.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    )
  }

  if (variant === 'drop') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 4c-3.6 4.1-5.4 6.8-5.4 9.1a5.4 5.4 0 0 0 10.8 0c0-2.3-1.8-5-5.4-9.1z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    )
  }

  if (variant === 'cube') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M12 21v-9l8-4.5M12 12L4 7.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 3.8l2 4.5 4.8.5-3.6 3 1 4.7L12 14l-4.2 2.5 1-4.7-3.6-3 4.8-.5 2-4.5z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  )
}

export default BrandGlyph
