import { asList } from '../utils/format'
import Section from './ui/Section'

export default function About({ about }) {
  const paragraphs = asList(about?.summary)
  if (!paragraphs.length) return null

  return (
    <Section id="about" title="About Me">
      <div className="mx-auto max-w-4xl space-y-6">
        {paragraphs.map((p, i) => (
          <p key={p} className="reveal text-lg leading-relaxed text-gray-700 sm:text-justify dark:text-gray-300" style={{ '--i': i + 1 }}>
            {p}
          </p>
        ))}
        {about.closing && (
          <p className="reveal pt-2 text-center text-lg font-semibold text-gray-900 dark:text-white" style={{ '--i': paragraphs.length + 1 }}>
            {about.closing}
          </p>
        )}
      </div>
    </Section>
  )
}
