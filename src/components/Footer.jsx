import { ArrowUp, Codeforces, GitHub, LeetCode, LinkedIn, Mail } from './ui/Icons'

export default function Footer({ about, contact, links }) {
  const year = new Date().getFullYear()
  const name = about?.full_name ?? about?.name

  const socials = [
    contact?.github && { href: contact.github, label: 'GitHub', Icon: GitHub },
    contact?.linkedin && { href: contact.linkedin, label: 'LinkedIn', Icon: LinkedIn },
    contact?.email && { href: `mailto:${contact.email}`, label: 'Email', Icon: Mail },
    contact?.leetcode && { href: contact.leetcode, label: 'LeetCode', Icon: LeetCode },
    contact?.codeforces && { href: contact.codeforces, label: 'Codeforces', Icon: Codeforces },
  ].filter(Boolean)

  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-black">
      <div className="shell grid gap-10 py-12 md:grid-cols-3">
        <div>
          <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">{name}</h3>
          {about?.tagline && <p className="max-w-sm text-sm leading-relaxed text-gray-600 dark:text-gray-400">{about.tagline}</p>}
        </div>

        <nav aria-label="Footer">
          <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Quick Links</h3>
          <ul className="grid grid-cols-2 gap-2">
            {links.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="text-sm text-gray-600 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
                  {l.label}
                </a>
              </li>
            ))}
            {contact?.resume && (
              <li>
                <a
                  href={contact.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
                >
                  Resume
                </a>
              </li>
            )}
          </ul>
        </nav>

        {socials.length > 0 && (
          <div>
            <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Connect</h3>
            <ul className="flex flex-wrap gap-4">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="text-gray-600 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
                  >
                    <s.Icon size={22} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="shell flex flex-col items-center justify-between gap-3 border-t border-gray-200 py-6 text-sm text-gray-600 sm:flex-row dark:border-gray-800 dark:text-gray-400">
        <p>
          © {year} {name}. All rights reserved.
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-gray-900 dark:hover:text-white">
          Back to top
          <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  )
}
