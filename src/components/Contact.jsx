import { useEffect, useState } from 'react'
import { prettyUrl } from '../utils/format'
import { ArrowUpRight, Check, Codeforces, Copy, GitHub, LeetCode, LinkedIn, Mail, Phone } from './ui/Icons'
import Section from './ui/Section'

function CopyButton({ value }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  if (!navigator.clipboard) return null

  const copy = () =>
    navigator.clipboard
      .writeText(value)
      .then(() => setCopied(true))
      .catch(() => {})

  return (
    <button type="button" onClick={copy} className="btn btn-outline">
      {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
    </button>
  )
}

export default function Contact({ contact }) {
  if (!contact) return null

  const channels = [
    contact.linkedin && { href: contact.linkedin, label: 'LinkedIn', value: prettyUrl(contact.linkedin), Icon: LinkedIn },
    contact.github && { href: contact.github, label: 'GitHub', value: prettyUrl(contact.github), Icon: GitHub },
    contact.phone && { href: `tel:${contact.phone}`, label: 'Phone', value: contact.phone, Icon: Phone },
    contact.leetcode && { href: contact.leetcode, label: 'LeetCode', value: prettyUrl(contact.leetcode), Icon: LeetCode },
    contact.codeforces && { href: contact.codeforces, label: 'Codeforces', value: prettyUrl(contact.codeforces), Icon: Codeforces },
  ].filter(Boolean)

  return (
    <Section id="contact" title="Get In Touch" intro="Open to conversations about roles, projects, and collaboration.">
      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="rise card relative overflow-hidden p-6 sm:p-8">
          <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
          <h3 className="relative text-2xl leading-tight font-bold tracking-tight text-gray-900 sm:text-3xl dark:text-white">
            Let’s build something reliable together.
          </h3>
          <p className="relative mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
            Have a role, a project, or a question? Email is the fastest way to reach me.
          </p>
          {contact.email && (
            <>
              <a
                href={`mailto:${contact.email}`}
                className="relative mt-7 inline-block text-lg font-semibold break-all text-blue-600 underline decoration-blue-600/30 underline-offset-8 transition-colors hover:decoration-blue-600 sm:text-xl dark:text-blue-400 dark:decoration-blue-400/30 dark:hover:decoration-blue-400"
              >
                {contact.email}
              </a>
              <div className="relative mt-7 flex flex-wrap gap-3">
                <a href={`mailto:${contact.email}`} className="btn btn-primary">
                  <Mail size={15} />
                  Send an email
                </a>
                <CopyButton value={contact.email} />
              </div>
            </>
          )}
        </div>

        {channels.length > 0 && (
          <ul className="grid gap-3">
            {channels.map((c, i) => (
              <li key={c.label} className="rise" style={{ '--i': i + 1 }}>
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 px-5 py-3.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/60 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-blue-400/40"
                >
                  <span className="icon-wave text-gray-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                    <c.Icon size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-gray-900 dark:text-white">{c.label}</span>
                    <span className="block truncate text-[13px] text-gray-600 dark:text-gray-400">{c.value}</span>
                  </span>
                  <ArrowUpRight size={15} className="shrink-0 text-gray-400 transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  )
}
