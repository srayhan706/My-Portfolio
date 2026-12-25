import { useScrollReveal } from '../../hooks/useScrollReveal'

// Marks its subtree `is-visible` once it scrolls into view, which starts the
// .reveal / .pop / .rise / .grow-x animations inside it (see index.css).
export function Reveal({ as = 'div', className = '', children, ...rest }) {
  const [ref, visible] = useScrollReveal()
  const Tag = as

  return (
    <Tag ref={ref} className={`${className} ${visible ? 'is-visible' : ''}`} {...rest}>
      {children}
    </Tag>
  )
}

// `grouped` sections wrap each of their groups in a Reveal themselves, so long
// sections animate group by group instead of all at once.
export default function Section({ id, title, intro, grouped = false, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-16 sm:py-20">
      <div className="shell">
        <Reveal as="header" className="mb-12 text-center">
          <h2 id={`${id}-title`} className="reveal mb-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            {title}
          </h2>
          <div aria-hidden className="grow-x mx-auto h-1 w-28 rounded-full bg-amber-500 dark:bg-amber-400" />
          {intro && (
            <p className="reveal mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-400" style={{ '--i': 1 }}>
              {intro}
            </p>
          )}
        </Reveal>
        {grouped ? children : <Reveal>{children}</Reveal>}
      </div>
    </section>
  )
}

// Group title with a short gradient rule, used inside sections (skills, experience).
export function SubHeading({ children }) {
  return (
    <div className="reveal mb-6">
      <h3 className="inline-block text-xl font-semibold text-gray-900 sm:text-2xl dark:text-white">{children}</h3>
      <div aria-hidden className="grow-x mt-1.5 h-0.5 w-14 origin-left rounded-full bg-linear-to-r from-blue-500 to-cyan-400" />
    </div>
  )
}
