import { useEffect, useRef, useState } from 'react'
import { splitTitle } from '../utils/format'
import { ArrowRight, ArrowUpRight, Close, GitHub, Star } from './ui/Icons'
import Section from './ui/Section'

const MAX_TAGS = 4

// Each card has no screenshot, so its cover is a tinted panel with the project name.
const COVERS = [
  'from-blue-600/30 via-blue-500/5 to-transparent',
  'from-amber-500/30 via-amber-400/5 to-transparent',
  'from-emerald-500/30 via-emerald-400/5 to-transparent',
  'from-violet-600/30 via-violet-500/5 to-transparent',
]

function Cover({ name, order }) {
  return (
    <div aria-hidden className="relative h-44 overflow-hidden bg-neutral-950 sm:h-48">
      <div className={`absolute inset-0 bg-radial-[at_15%_15%] ${COVERS[order % COVERS.length]} transition-transform duration-700 ease-out group-hover:scale-125`} />
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgb(255_255_255/0.25)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <p className="absolute inset-x-5 bottom-4 line-clamp-2 text-2xl leading-tight font-extrabold tracking-tight text-white/90 drop-shadow-md transition-transform duration-500 group-hover:-translate-y-1 sm:text-[1.7rem]">
        {name}
      </p>
    </div>
  )
}

function ProjectCard({ project, order, onOpen }) {
  const [name, subtitle] = splitTitle(project.title)
  const tech = project.tech ?? []
  const extra = tech.length - MAX_TAGS

  return (
    <article
      style={{ '--i': order }}
      className="rise card card-hover group relative flex w-full flex-col overflow-hidden md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)]"
    >
      {/* One-off sheen that sweeps across the card as it arrives. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl">
        <div className="shine absolute -inset-y-2 -left-1/3 w-1/3 bg-linear-to-r from-transparent via-white/40 to-transparent dark:via-white/20" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-2xl bg-linear-to-br from-amber-500/10 via-transparent to-yellow-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative">
        <Cover name={name} order={order} />
        <span className="badge absolute top-3 left-3">
          <Star size={12} />
          Featured
        </span>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} source code on GitHub`}
            className="absolute top-3 right-3 z-30 rounded-full bg-white/90 p-2 text-gray-800 shadow backdrop-blur transition-all duration-500 hover:scale-110 hover:text-black lg:-translate-y-1 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 dark:bg-neutral-900/90 dark:text-gray-100 dark:hover:text-white"
          >
            <GitHub size={16} />
          </a>
        )}
      </div>

      <div className="relative z-30 flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{name}</h3>
        {subtitle && <p className="mt-0.5 text-sm font-medium text-blue-600 dark:text-blue-400">{subtitle}</p>}
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{project.description}</p>

        {tech.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {tech.slice(0, MAX_TAGS).map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
            {extra > 0 && <li className="tag">+{extra}</li>}
          </ul>
        )}

        <div className="mt-auto pt-5">
          <div className="flex items-center gap-3 border-t border-gray-100 pt-4 dark:border-neutral-800">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
              >
                <GitHub size={15} />
                Code
              </a>
            )}
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="btn btn-primary ml-auto !h-9 !px-4"
              aria-haspopup="dialog"
            >
              Details
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  const [name, subtitle] = splitTitle(project?.title)

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      // A click on the backdrop lands on the <dialog> element itself.
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="project-dialog-title"
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-2xl border border-gray-200 bg-white p-0 text-gray-900 shadow-2xl dark:border-neutral-800 dark:bg-neutral-900 dark:text-gray-100"
    >
      {project && (
        <div className="max-h-[85dvh] overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 id="project-dialog-title" className="text-2xl font-bold tracking-tight">
                {name}
              </h3>
              {subtitle && <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400">{subtitle}</p>}
            </div>
            <button
              type="button"
              onClick={() => ref.current.close()}
              aria-label="Close details"
              className="rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-neutral-800 dark:hover:text-white"
            >
              <Close size={18} />
            </button>
          </div>

          <p className="mt-5 leading-relaxed text-gray-700 dark:text-gray-300">{project.description}</p>

          {project.highlights?.length > 0 && (
            <>
              <h4 className="mt-7 text-sm font-semibold tracking-wide text-gray-900 uppercase dark:text-white">Highlights</h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
                    <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500 dark:bg-amber-400" />
                    {h}
                  </li>
                ))}
              </ul>
            </>
          )}

          {project.tech?.length > 0 && (
            <>
              <h4 className="mt-7 text-sm font-semibold tracking-wide text-gray-900 uppercase dark:text-white">Tech stack</h4>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </>
          )}

          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
              <GitHub size={16} />
              View on GitHub
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      )}
    </dialog>
  )
}

export default function Projects({ projects, githubHref }) {
  const [open, setOpen] = useState(null)

  if (!projects?.length) return null

  return (
    <Section id="projects" title="Featured Projects">
      <div className="flex flex-wrap justify-center gap-8">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} order={i} onOpen={setOpen} />
        ))}
      </div>
      {githubHref && (
        <div className="reveal mt-12 flex justify-center" style={{ '--i': projects.length }}>
          <a href={githubHref} target="_blank" rel="noopener noreferrer" className="btn btn-outline group">
            More on GitHub
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      )}
      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </Section>
  )
}
