export { SiCodeforces as Codeforces, SiLeetcode as LeetCode } from 'react-icons/si'

const base = {
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  'aria-hidden': true,
}

function Stroke({ className = '', size = 16, children }) {
  return (
    <svg {...base} width={size} height={size} className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

export function ArrowUpRight(props) {
  return (
    <Stroke {...props}>
      <path d="M7 17L17 7M9 7h8v8" />
    </Stroke>
  )
}

export function ArrowUp(props) {
  return (
    <Stroke {...props}>
      <path d="M12 19V5M6 11l6-6 6 6" />
    </Stroke>
  )
}

export function Close(props) {
  return (
    <Stroke {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Stroke>
  )
}

export function Menu(props) {
  return (
    <Stroke {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Stroke>
  )
}

export function GitHub({ className = '', size = 16 }) {
  return (
    <svg {...base} width={size} height={size} className={className} fill="currentColor">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.38-3.37-1.38-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.37 9.37 0 0112 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.1 10.1 0 0022 12.23C22 6.58 17.52 2 12 2z" />
    </svg>
  )
}

export function LinkedIn(props) {
  return (
    <Stroke {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V16M8 7.75v.01M11.5 16v-3.25c0-1.25.9-2.25 2.1-2.25s2.15 1 2.15 2.25V16M11.5 10.5V16" />
    </Stroke>
  )
}

export function Mail(props) {
  return (
    <Stroke {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M4 7l8 6 8-6" />
    </Stroke>
  )
}

export function Phone(props) {
  return (
    <Stroke {...props}>
      <path d="M5 4h3.5l1.5 4.5-2 1.5a12 12 0 006 6l1.5-2 4.5 1.5V19a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
    </Stroke>
  )
}

export function Download(props) {
  return (
    <Stroke {...props}>
      <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
    </Stroke>
  )
}

export function Copy(props) {
  return (
    <Stroke {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M5 15V6a2 2 0 012-2h9" />
    </Stroke>
  )
}

export function Check(props) {
  return (
    <Stroke {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Stroke>
  )
}

export function Sun(props) {
  return (
    <Stroke {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </Stroke>
  )
}

export function Moon(props) {
  return (
    <Stroke {...props}>
      <path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z" />
    </Stroke>
  )
}

export function Building(props) {
  return (
    <Stroke {...props}>
      <path d="M4 21V5a1 1 0 011-1h9a1 1 0 011 1v16M15 10h4a1 1 0 011 1v10M3 21h18M8 8h3M8 12h3M8 16h3" />
    </Stroke>
  )
}

export function Graduation(props) {
  return (
    <Stroke {...props}>
      <path d="M2.5 9.5L12 5l9.5 4.5L12 14 2.5 9.5z" />
      <path d="M6.5 11.5v4.5c0 1.38 2.46 2.5 5.5 2.5s5.5-1.12 5.5-2.5v-4.5M21.5 9.5v5" />
    </Stroke>
  )
}

export function Users(props) {
  return (
    <Stroke {...props}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0113 0M16 4.8a3.5 3.5 0 010 6.4M18 14.2a6.5 6.5 0 013.5 5.8" />
    </Stroke>
  )
}

export function MapPin(props) {
  return (
    <Stroke {...props}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </Stroke>
  )
}

export function Calendar(props) {
  return (
    <Stroke {...props}>
      <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
      <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
    </Stroke>
  )
}

export function FileText(props) {
  return (
    <Stroke {...props}>
      <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </Stroke>
  )
}

export function Star(props) {
  return (
    <Stroke {...props}>
      <path d="M12 3.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L12 16.9l-5.25 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5z" />
    </Stroke>
  )
}

export function Trophy(props) {
  return (
    <Stroke {...props}>
      <path d="M8 4h8v5a4 4 0 01-8 0V4zM8 6H5a2 2 0 000 4h3M16 6h3a2 2 0 010 4h-3M12 13v4M8.5 21h7M10 17h4l.5 4h-5l.5-4z" />
    </Stroke>
  )
}

export function ArrowRight(props) {
  return (
    <Stroke {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Stroke>
  )
}
