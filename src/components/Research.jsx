import { ArrowUpRight, FileText } from './ui/Icons'
import Section from './ui/Section'

export default function Research({ research }) {
  if (!research) return null

  // "CATS: Curvature-Adaptive ..." -> acronym + full title
  const [acronym, ...rest] = research.title.split(':')
  const subtitle = rest.join(':').trim()
  const onArxiv = /arxiv\.org/.test(research.paper_url ?? '')

  return (
    <Section id="research" title="Publications">
      <article className="rise card card-hover group mx-auto grid max-w-5xl overflow-hidden md:grid-cols-[220px_1fr]">
        {/* Title panel, in the same style as the project covers. */}
        <div aria-hidden className="relative flex min-h-36 items-end overflow-hidden bg-neutral-950 p-6 md:min-h-full">
          <div className="absolute inset-0 bg-radial-[at_20%_20%] from-blue-600/40 via-cyan-400/5 to-transparent transition-transform duration-700 group-hover:scale-125" />
          <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgb(255_255_255/0.25)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="relative">
            <FileText size={28} className="text-blue-300" />
            <p className="mt-3 text-4xl font-extrabold tracking-tight text-white">{subtitle ? acronym : 'Paper'}</p>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-[11px] font-semibold text-purple-800 dark:bg-purple-900/30 dark:text-purple-300">
              Research paper
            </span>
            {onArxiv && <span className="badge">arXiv</span>}
          </div>

          <h3 className="mt-4 text-xl leading-snug font-semibold text-gray-900 sm:text-2xl dark:text-white">
            {subtitle ? (
              <>
                <span className="text-blue-600 dark:text-blue-400">{acronym}:</span> {subtitle}
              </>
            ) : (
              research.title
            )}
          </h3>
          <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-400">{research.description}</p>

          {research.highlights?.length > 0 && (
            <ul className="mt-5 space-y-2.5">
              {research.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
                  <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500 dark:bg-amber-400" />
                  {h}
                </li>
              ))}
            </ul>
          )}

          {research.domain?.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {research.domain.map((d) => (
                <li key={d} className="tag">
                  {d}
                </li>
              ))}
            </ul>
          )}

          {research.paper_url && (
            <div className="mt-6 border-t border-gray-100 pt-5 dark:border-neutral-800">
              <a href={research.paper_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                {research.paper_label ?? 'Read paper (PDF)'}
                <ArrowUpRight size={15} />
              </a>
            </div>
          )}
        </div>
      </article>
    </Section>
  )
}
