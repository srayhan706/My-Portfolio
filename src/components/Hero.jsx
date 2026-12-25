import { useEffect, useState } from 'react'
import { asList } from '../utils/format'
import { ArrowUpRight, Codeforces, Download, GitHub, LeetCode, LinkedIn, Mail } from './ui/Icons'

// Cycles through the roles; every word shares one grid cell, so the box is always as wide as the longest.
function RotatingRoles({ roles }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (roles.length < 2) return undefined
    const t = setInterval(() => setCurrent((c) => (c + 1) % roles.length), 2800)
    return () => clearInterval(t)
  }, [roles.length])

  return (
    <>
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden className="inline-grid justify-items-center lg:justify-items-start">
        {roles.map((r, i) => {
          const state = i === current ? 'active' : i === (current - 1 + roles.length) % roles.length ? 'leaving' : 'waiting'
          return (
            <span
              key={r}
              className={`relative col-start-1 row-start-1 whitespace-nowrap pb-2 transition-all duration-600 ease-out ${
                state === 'active' ? 'translate-y-0 opacity-100' : state === 'leaving' ? '-translate-y-5 opacity-0' : 'translate-y-5 opacity-0'
              }`}
            >
              {r}
              <span
                className={`absolute bottom-0 left-0 h-1 rounded-full bg-blue-600 transition-[width] duration-600 ease-out dark:bg-blue-400 ${
                  state === 'active' ? 'w-full delay-300' : 'w-0'
                }`}
              />
            </span>
          )
        })}
      </span>
    </>
  )
}

export default function Hero({ about, contact }) {
  if (!about) return null

  const roles = asList(about.roles).length ? asList(about.roles) : asList(about.title)
  const fullName = about.full_name ?? about.name

  const socials = [
    contact?.github && { href: contact.github, label: 'GitHub', Icon: GitHub },
    contact?.linkedin && { href: contact.linkedin, label: 'LinkedIn', Icon: LinkedIn },
    contact?.leetcode && { href: contact.leetcode, label: 'LeetCode', Icon: LeetCode },
    contact?.codeforces && { href: contact.codeforces, label: 'Codeforces', Icon: Codeforces },
    contact?.email && { href: `mailto:${contact.email}`, label: 'Email', Icon: Mail },
  ].filter(Boolean)

  return (
    <section id="top" className="relative flex min-h-svh flex-col pt-28 lg:pt-32">
      <div className="shell flex flex-1 flex-col items-center justify-center gap-12 pb-28 lg:flex-row-reverse lg:justify-between lg:gap-20">
        <div className="animate-rise relative shrink-0" style={{ '--i': 2 }}>
          <div
            aria-hidden
            className="absolute -inset-6 -z-10 rounded-full bg-linear-to-tr from-blue-500/20 via-transparent to-amber-400/20 blur-2xl"
          />
          <div className="h-64 w-64 overflow-hidden rounded-full shadow-2xl ring-4 ring-gray-500/20 transition-all duration-500 hover:ring-gray-500/40 sm:h-72 sm:w-72 lg:h-96 lg:w-96 dark:ring-[#fffafa]">
            <img
              src="/f.png"
              alt={`Portrait of ${fullName}`}
              width={384}
              height={384}
              className="h-full w-full bg-white object-cover object-top transition-transform duration-700 hover:scale-110"
            />
          </div>
        </div>

        <div className="flex-1 text-center lg:text-left">
          <p className="animate-rise text-2xl font-bold text-gray-900 sm:text-3xl dark:text-white">Hi, I’m</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-black uppercase sm:text-5xl xl:text-6xl dark:text-white">
            <span className="sr-only">{fullName}</span>
            {/* Letters rise one by one; each word stays unbroken so lines wrap only between words. */}
            <span aria-hidden>
              {fullName.split(' ').map((word, w, words) => {
                const offset = words.slice(0, w).join(' ').length + (w ? 1 : 0)
                return (
                  <span key={word + w}>
                    <span className="inline-block whitespace-nowrap">
                      {word.split('').map((ch, i) => (
                        <span key={i} className="animate-rise inline-block" style={{ '--i': (offset + i) * 0.35 }}>
                          {ch}
                        </span>
                      ))}
                    </span>
                    {w < words.length - 1 && ' '}
                  </span>
                )
              })}
            </span>
          </h1>

          <p className="animate-rise mt-6 text-3xl font-medium text-gray-900 sm:text-4xl xl:text-5xl dark:text-white" style={{ '--i': 3 }}>
            <RotatingRoles roles={roles} />
          </p>

          {about.tagline && (
            <p className="animate-rise mx-auto mt-8 max-w-xl text-lg leading-relaxed text-gray-600 lg:mx-0 dark:text-gray-400" style={{ '--i': 4 }}>
              {about.tagline}
            </p>
          )}

          <div className="animate-rise mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start" style={{ '--i': 5 }}>
            <a href="#contact" className="btn btn-primary">
              Get in touch
              <ArrowUpRight size={15} />
            </a>
            {contact?.resume && (
              <a href={contact.resume} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <Download size={15} />
                Download CV
              </a>
            )}
          </div>

          {socials.length > 0 && (
            <ul className="animate-rise mt-8 flex flex-wrap items-center justify-center gap-2 lg:justify-start" style={{ '--i': 6 }}>
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="icon-btn"
                  >
                    <s.Icon size={17} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <a href="#about" aria-label="Scroll to next section" className="scroll-hint absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block" />
    </section>
  )
}
