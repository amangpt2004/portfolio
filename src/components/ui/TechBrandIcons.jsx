import { useId } from 'react'

/**
 * Brand-colored vector icons for Skills & Experience matching SanskarGupta.dev's
 * full-color react-icons/si marquee and hover-expanding stack chips.
 */

export function TechBrandIcon({ name, className = 'size-5' }) {
  const uid = useId()
  const key = (name || '').toLowerCase()

  if (key.includes('kotlin')) {
    const gradId = `kt-grad-${uid}`
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E44857" />
            <stop offset="50%" stopColor="#C711E1" />
            <stop offset="100%" stopColor="#7F52FF" />
          </linearGradient>
        </defs>
        <path d="M24 24H0V0h24L12 12Z" fill={`url(#${gradId})`} />
      </svg>
    )
  }

  if (key.includes('jetpack') || key.includes('compose')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" fill="#4285F4" fillOpacity="0.2" stroke="#4285F4" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M12 6.5L7 9.4v5.2l5 2.9 5-2.9V9.4l-5-2.9z" fill="#3DDC84" />
      </svg>
    )
  }

  if (key.includes('android')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#3DDC84" aria-hidden="true">
        <path d="M17.523 15.341a1 1 0 1 1 0-2 1 1 0 0 1 0 2m-11.046 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2m11.405-6.02 1.997-3.46a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152L17.136 8.95a11.96 11.96 0 0 0-10.272 0L4.84 5.446a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.46C2.688 11.186.343 14.658 0 18.761h24c-.343-4.103-2.688-7.575-6.118-9.44" />
      </svg>
    )
  }

  if (key.includes('java') && !key.includes('javascript')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M8.85 18.2s-.9.52.64.7c1.86.21 2.81.18 4.86-.2 0 0 .54.34 1.29.63-4.59 1.97-10.4-.11-6.79-1.13" fill="#5382A1" />
        <path d="M8.29 15.63s-1.01.75.53.91c1.99.2 3.56.22 6.28-.3 0 0 .38.38.97.59-5.56 1.63-11.75.13-7.78-1.2" fill="#5382A1" />
        <path d="M13.5 11.7c1.14 1.31-.3 2.5-.3 2.5s2.89-1.49 1.56-3.36c-1.24-1.74-2.19-2.61 2.96-5.6 0 0-8.08 2.02-4.22 6.46" fill="#E76F00" />
        <path d="M12.27 2.2s2.24 2.24-2.12 5.68c-3.5 2.76-.8 4.33 0 6.13-2.04-1.84-3.54-3.47-2.54-4.98 1.48-2.22 5.58-3.3 4.66-6.83" fill="#E76F00" />
      </svg>
    )
  }

  if (key.includes('javascript')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect width="24" height="24" rx="3" fill="#F7DF1E" />
        <path d="M7.5 17.7l1.55-.94c.3.53.57.98 1.23.98.63 0 1.03-.25 1.03-1.2V10h1.92v6.58c0 2-1.17 2.9-2.88 2.9-1.54 0-2.43-.8-2.85-1.78m7.06-.22l1.55-.9c.41.67.94 1.16 1.88 1.16.79 0 1.3-.4 1.3-.94 0-.65-.52-.88-1.39-1.26l-.48-.2c-1.38-.59-2.3-1.33-2.3-2.89 0-1.44 1.1-2.54 2.81-2.54 1.22 0 2.1.42 2.73 1.54l-1.49.96c-.33-.59-.68-.82-1.24-.82-.56 0-.92.36-.92.82 0 .58.36.81 1.19 1.17l.48.2c1.63.7 2.54 1.41 2.54 3.01 0 1.72-1.35 2.67-3.17 2.67-1.77 0-2.92-.84-3.49-1.95" fill="#000" />
      </svg>
    )
  }

  if (key.includes('typescript')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect width="24" height="24" rx="3" fill="#3178C6" />
        <path d="M13.3 12.1H10v7.4H8.1v-7.4H4.8v-1.6h8.5zm1.1 5.6c.4.2.9.4 1.4.5s1 .2 1.5.2c.5 0 1 0 1.4-.1.4-.1.8-.2 1.1-.4.3-.2.5-.4.7-.7.2-.3.2-.7.2-1.1 0-.4-.1-.7-.2-1s-.3-.5-.6-.7-.6-.4-1-.6l-1.1-.5c-.3-.1-.6-.3-.8-.4-.2-.1-.4-.3-.5-.4-.1-.2-.2-.3-.2-.5s.1-.4.2-.5c.1-.1.2-.2.4-.3s.4-.1.6-.2.5-.1.7-.1c.3 0 .6 0 .9.1.3.1.5.1.8.2s.5.2.7.3v-1.6c-.4-.2-.9-.3-1.3-.4-.4-.1-.9-.1-1.4-.1-.5 0-1 .1-1.5.2-.4.1-.8.3-1.1.5-.3.2-.6.5-.7.9-.2.3-.3.7-.3 1.1 0 .6.2 1.1.5 1.5.3.4.8.8 1.5 1.1l1.1.5c.3.1.5.3.7.4.2.1.3.3.4.4.1.2.1.3.1.5s0 .3-.1.4c-.1.1-.2.2-.4.3-.2.1-.4.1-.6.2h-.7c-.4 0-.9-.1-1.3-.2-.4-.1-.8-.3-1.2-.6z" fill="#fff" />
      </svg>
    )
  }

  if (key.includes('python')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M11.9 2C7.1 2 7.4 4.1 7.4 4.1v2.2h4.6v.7H5.5S2 6.6 2 11.4s3 4.6 3 4.6h1.8v-2.2s-.1-3 2.9-3h4.9s2.8 0 2.8-2.7V4.7S17.8 2 11.9 2m-1.6 1.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8" fill="#3776AB" />
        <path d="M12.1 22c4.8 0 4.5-2.1 4.5-2.1v-2.2H12v-.7h6.5s3.5.4 3.5-4.4-3-4.6-3-4.6h-1.8v2.2s.1 3-2.9 3H9.4s-2.8 0-2.8 2.7v3.4S6.2 22 12.1 22m1.6-1.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8" fill="#FFD43B" />
      </svg>
    )
  }

  if (key.includes('react')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1.2">
          <ellipse cx="12" cy="12" rx="10" ry="3.8" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
        </g>
      </svg>
    )
  }

  if (key.includes('next')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="currentColor" />
        <path d="M16.5 17.5L9.8 8.2H8.2v7.6h1.3v-6l5.9 8.2a9 9 0 0 0 1.1-.5M14.5 8.2h1.3v5.4h-1.3z" className="fill-[hsl(var(--background))]" />
      </svg>
    )
  }

  if (key.includes('tailwind')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#38BDF8" aria-hidden="true">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6M7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12" />
      </svg>
    )
  }

  if (key.includes('firebase')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M4.8 18.2L7.1 3.7c.1-.6.9-.8 1.2-.3l2.6 4.8L4.8 18.2z" fill="#FFA000" />
        <path d="M4.8 18.2L15.9 6.6c.4-.4 1.1-.2 1.2.4l2.1 11.2L12 22.3l-7.2-4.1z" fill="#FFCA28" />
        <path d="M4.8 18.2l6.1-10 2.5 4.6-8.6 5.4z" fill="#F57C00" />
      </svg>
    )
  }

  if (key.includes('fastapi')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="#009688" />
        <path d="M12.9 5.5L7.6 13h4l-.8 5.5L16.4 11h-4l.5-5.5z" fill="#fff" />
      </svg>
    )
  }

  if (key.includes('postgres')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#336791" aria-hidden="true">
        <path d="M12 2C7.6 2 4 4.8 4 8.3v7.4C4 19.2 7.6 22 12 22s8-2.8 8-6.3V8.3C20 4.8 16.4 2 12 2m0 2c3.3 0 6 1.9 6 4.3S15.3 12.6 12 12.6 6 10.7 6 8.3 8.7 4 12 4m6 11.7c0 2.4-2.7 4.3-6 4.3s-6-1.9-6-4.3V12c1.5 1.5 3.6 2.5 6 2.5s4.5-1 6-2.5z" />
      </svg>
    )
  }

  if (key.includes('room') || key.includes('sqlite')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#00ADB5" strokeWidth="1.9" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="8" ry="3" fill="#00ADB5" fillOpacity="0.2" />
        <path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
        <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
      </svg>
    )
  }

  if (key.includes('docker')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#2496ED" aria-hidden="true">
        <path d="M13 7h2v2h-2zm-3 0h2v2h-2zm-3 0h2v2H7zm6 3h2v2h-2zm-3 0h2v2h-2zm-3 0h2v2H7zm-3 0h2v2H4zm9-6h2v2h-2zm9.3 7.6c-.4-.3-1.4-.4-2.2-.2-.1-.9-.6-1.6-1.4-2.2l-.3-.2-.2.3c-.4.6-.5 1.5-.2 2.2-.3.2-.8.3-1.3.3H2.2l-.1.4c-.2 1.8.1 3.7.9 5.2.9 1.6 2.5 2.7 4.7 2.8 5.2.3 9.7-1.6 11.9-6.2.8 0 2.5.1 3.3-1.6l.1-.3z" />
      </svg>
    )
  }

  if (key.includes('gcp') || key.includes('google cloud')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M16.5 9.2A5.5 5.5 0 0 0 6.7 8.4L4.2 10.9A5 5 0 0 0 7 19h5v-2.5H7a2.5 2.5 0 0 1-.5-4.9l1.3-.3.3-1.3a3 3 0 0 1 5.7-.4l.4 1.1 1.2.1A2.5 2.5 0 0 1 17 16.5h-2V19h2a5 5 0 0 0-.5-9.8" fill="#4285F4" />
        <path d="M6.7 8.4L9 10.7a3 3 0 0 1 4.2-.8l1.8-1.8a5.5 5.5 0 0 0-8.3.3" fill="#EA4335" />
        <path d="M7 19h5v-2.5H7a2.5 2.5 0 0 1-1.9-.9l-1.8 1.8A5 5 0 0 0 7 19" fill="#34A853" />
        <path d="M4.2 10.9A5 5 0 0 0 3.3 17.4l1.8-1.8a2.5 2.5 0 0 1 .9-3.9z" fill="#FBBC05" />
      </svg>
    )
  }

  if (key.includes('github action')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#2088FF" strokeWidth="1.9" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M10 8.5l6 3.5-6 3.5z" fill="#2088FF" />
      </svg>
    )
  }

  if (key.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5" />
      </svg>
    )
  }

  if (key.includes('git')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#F05032" aria-hidden="true">
        <path d="M22.7 11.1L12.9 1.3a1.6 1.6 0 0 0-2.3 0L8.4 3.5l2.8 2.8a1.9 1.9 0 0 1 2.4 2.4l2.7 2.7a1.9 1.9 0 1 1-1.1 1.1l-2.5-2.5v6.6a1.9 1.9 0 1 1-1.6-.1V9.8a1.9 1.9 0 0 1-1-2.5L7.3 4.5 1.3 10.6a1.6 1.6 0 0 0 0 2.3l9.8 9.8a1.6 1.6 0 0 0 2.3 0l9.3-9.3a1.6 1.6 0 0 0 0-2.3" />
      </svg>
    )
  }

  if (key.includes('figma')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M8.5 2h3.5v7H8.5a3.5 3.5 0 0 1 0-7" fill="#F24E1E" />
        <path d="M12 2h3.5a3.5 3.5 0 0 1 0 7H12z" fill="#FF7262" />
        <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0" fill="#1ABCFE" />
        <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 0 1-7 0" fill="#0ACF83" />
        <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5" fill="#A259FF" />
      </svg>
    )
  }

  if (key.includes('linux')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#1793D1" fillOpacity="0.18" stroke="#1793D1" strokeWidth="1.5" />
        <path d="M12 5.5c-1.8 0-3 1.8-3 4.2 0 1.3-.8 2.4-1.2 3.8-.5 1.8.4 3.5 2 4 .5.2 1.4.4 2.2.4s1.7-.2 2.2-.4c1.6-.5 2.5-2.2 2-4-.4-1.4-1.2-2.5-1.2-3.8 0-2.4-1.2-4.2-3-4.2" fill="#FCC624" />
      </svg>
    )
  }

  if (key.includes('camerax') || key.includes('opencv') || key.includes('vision') || key.includes('ppg')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#F43F5E" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="3.5" fill="#F43F5E" fillOpacity="0.3" />
      </svg>
    )
  }

  if (key.includes('hilt') || key.includes('mvvm') || key.includes('flow') || key.includes('udf') || key.includes('offline')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#7F52FF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3L3 8l9 5 9-5-9-5z" fill="#7F52FF" fillOpacity="0.2" />
        <path d="M3 12.5l9 5 9-5" />
        <path d="M3 16.5l9 5 9-5" />
      </svg>
    )
  }

  if (key.includes('alarm') || key.includes('workmanager')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#F59E0B" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="13" r="7.5" fill="#F59E0B" fillOpacity="0.16" />
        <path d="M12 9v4l2.5 1.8" />
        <path d="M5 4l3 2M19 4l-3 2" />
      </svg>
    )
  }

  if (key.includes('retrofit') || key.includes('okhttp')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#22C55E" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 12h16M14 6l6 6-6 6" />
      </svg>
    )
  }

  if (key.includes('ai') || key.includes('gemini') || key.includes('groq')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" fill="#00ADB5" />
      </svg>
    )
  }

  if (key.includes('iam') || key.includes('security')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#10B981" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l7 3v5c0 4.5-3 8.3-7 9.8C8 19.3 5 15.5 5 11V6z" fill="#10B981" fillOpacity="0.18" />
      </svg>
    )
  }

  if (key.includes('supabase')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M11.9 21.6a1.1 1.1 0 0 1-1.9-.7V13H4.6a1.2 1.2 0 0 1-1-1.9l9-10.3a1.1 1.1 0 0 1 1.9.7v7.9h5.4a1.2 1.2 0 0 1 1 1.9z" fill="#3ECF8E" />
      </svg>
    )
  }

  if (key.includes('motion') || key.includes('radix')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M4 5.5L9.5 19h2L6 5.5zm6.5 0L14 14l3.5-8.5H20L14.8 19h-1.6L8 5.5z" fill="#00ADB5" />
      </svg>
    )
  }

  if (key.includes('material')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="#4285F4" fillOpacity="0.2" stroke="#4285F4" strokeWidth="1.7" />
        <path d="M6.5 6.5h11v11h-11z" fill="none" stroke="#34A853" strokeWidth="1.5" />
        <path d="M6.5 6.5l5.5 11 5.5-11" fill="none" stroke="#EA4335" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    )
  }

  if (key.includes('node')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M12 2l8.6 5v10L12 22l-8.6-5V7z" fill="#5FA04E" fillOpacity="0.22" stroke="#5FA04E" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="2.5" fill="#5FA04E" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#00ADB5" strokeWidth="1.9" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4" fill="#00ADB5" fillOpacity="0.15" />
      <circle cx="12" cy="12" r="3" fill="#00ADB5" />
    </svg>
  )
}
