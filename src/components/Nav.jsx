import { useEffect, useState } from 'react'
import { useActiveSection } from '../hooks/useActiveSection'
import { useTheme } from '../hooks/useTheme'
import { Moon, Sun } from './ui/Icons'

// "Sharif Rayhan" -> stacked script logo, second word in blue and indented.
function Logo({ name = '' }) {
  const [first, ...rest] = name.split(/\s+/)

  return (
    <a href="#top" aria-label={`${name}, back to top`} className="group relative flex flex-col font-script leading-none transition-opacity duration-300 hover:opacity-80">
      <span className="text-2xl font-bold text-gray-900 dark:text-white">{first}</span>
      {rest.length > 0 && (
        <span className="-mt-1 ml-8 text-xl font-bold text-blue-600 transition-all duration-300 group-hover:ml-10 dark:text-blue-400">{rest.join(' ')}</span>
      )}
    </a>
  )
}

function NavLink({ href, active, external, children }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      aria-current={active ? 'true' : undefined}
      className={`group relative px-3 py-2 text-sm font-medium transition-colors xl:px-4 ${
        active ? 'text-gray-900 dark:text-white' : 'text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
      }`}
    >
      <span className="relative z-10 inline-block transition-transform duration-300 group-hover:-translate-y-0.5">{children}</span>
      <span
        aria-hidden
        className={`absolute inset-x-3 bottom-1 h-0.5 origin-center rounded-full bg-gray-900 transition-transform duration-300 ease-out xl:inset-x-4 dark:bg-white ${
          active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        }`}
      />
    </a>
  )
}

export default function Nav({ name, links, resume }) {
  const [open, setOpen] = useState(false)
  const [theme, toggleTheme] = useTheme()
  const active = useActiveSection(['top', ...links.map((l) => l.id)])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  const ThemeIcon = theme === 'dark' ? Sun : Moon
  const menuItems = [...links.map((l) => ({ href: `#${l.id}`, label: l.label })), resume && { href: resume, label: 'Resume', external: true }].filter(Boolean)

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/90 backdrop-blur-lg dark:bg-black/90">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gray-900 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="shell flex h-16 items-center justify-between">
        <Logo name={name} />

        <div className="hidden items-center lg:flex">
          {links.map((l) => (
            <NavLink key={l.id} href={`#${l.id}`} active={active === l.id}>
              {l.label}
            </NavLink>
          ))}
          {resume && (
            <NavLink href={resume} external>
              Resume
            </NavLink>
          )}
          <button
            type="button"
            onClick={toggleTheme}
            className="group ml-2 rounded-lg p-2 text-gray-700 transition-all duration-300 hover:bg-gray-900/5 dark:text-gray-300 dark:hover:bg-white/10"
            aria-label={`Switch to ${nextTheme} theme`}
            title={`Switch to ${nextTheme} theme`}
          >
            <ThemeIcon size={20} className="transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="relative z-50 rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100 lg:hidden dark:text-gray-300 dark:hover:bg-neutral-900"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span className="flex h-5 w-6 flex-col justify-between">
            <span className={`h-0.5 w-full bg-current transition-all duration-300 ${open ? 'translate-y-[9px] rotate-45' : ''}`} />
            <span className={`h-0.5 w-full bg-current transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-full bg-current transition-all duration-300 ${open ? '-translate-y-[9px] -rotate-45' : ''}`} />
          </span>
        </button>
      </nav>

      {/* Full-screen mobile menu that slides down; links stagger in once it is open. */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        inert={!open}
        className={`fixed inset-0 z-40 flex h-dvh flex-col items-center justify-center bg-white transition-transform duration-500 lg:hidden dark:bg-black ${
          open ? 'translate-y-0' : 'pointer-events-none -translate-y-full'
        }`}
      >
        <nav aria-label="Mobile" className="flex w-full max-w-md flex-col items-center gap-2 overflow-y-auto px-6 py-20">
          {menuItems.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              onClick={() => setOpen(false)}
              className={`w-full rounded-xl px-8 py-3.5 text-center text-xl font-medium transition-all duration-300 hover:bg-gray-100 dark:hover:bg-white/10 ${
                active === item.href.slice(1) ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'
              } ${open ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
              style={{ transitionDelay: open ? `${150 + i * 50}ms` : '0ms' }}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={toggleTheme}
            className={`mt-4 flex items-center gap-3 rounded-xl px-8 py-3.5 text-gray-900 transition-all duration-300 hover:bg-gray-100 dark:text-white dark:hover:bg-white/10 ${
              open ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
            style={{ transitionDelay: open ? `${150 + menuItems.length * 50}ms` : '0ms' }}
          >
            <ThemeIcon size={22} />
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </nav>
      </div>
    </header>
  )
}
