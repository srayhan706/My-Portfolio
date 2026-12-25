import { asList } from '../utils/format'
import { Building, Calendar, Graduation, MapPin } from './ui/Icons'
import Section, { Reveal, SubHeading } from './ui/Section'

function Entry({ entry, order }) {
  const { Icon, title, org, location, period, note, points } = entry
  const current = /present/i.test(period ?? '')

  return (
    <li className="reveal relative pl-12 sm:pl-16" style={{ '--i': order }}>
      {/* Marker on the timeline */}
      <span className="absolute top-6 left-0 grid h-9 w-9 place-items-center rounded-full border border-gray-200 bg-white text-blue-600 shadow-sm sm:left-1 dark:border-neutral-700 dark:bg-neutral-900 dark:text-blue-400">
        <Icon size={17} />
      </span>

      <article className="card card-hover group p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
            <Calendar size={13} />
            {period}
          </span>
          {current && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Current
            </span>
          )}
        </div>

        <h4 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">{title}</h4>
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-gray-600 dark:text-gray-400">
          <span className="font-medium text-gray-800 dark:text-gray-200">{org}</span>
          {location && (
            <span className="inline-flex items-center gap-1">
              <MapPin size={14} />
              {location}
            </span>
          )}
        </p>
        {note && <p className="mt-3 inline-block rounded-lg bg-amber-50 px-3 py-1 text-sm font-medium text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">{note}</p>}

        {points?.length > 0 && (
          <ul className="mt-5 space-y-2.5 border-t border-gray-100 pt-5 dark:border-neutral-800">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
                <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500 dark:bg-amber-400" />
                {p}
              </li>
            ))}
          </ul>
        )}
      </article>
    </li>
  )
}

function Timeline({ title, entries }) {
  return (
    <Reveal>
      <SubHeading>{title}</SubHeading>
      <ol className="relative space-y-6">
        <span aria-hidden className="draw-y absolute top-2 bottom-2 left-[17px] w-0.5 rounded-full bg-linear-to-b from-blue-500 via-cyan-400 to-amber-400 sm:left-[21px]" />
        {entries.map((e, i) => (
          <Entry key={`${e.title}-${e.org}`} entry={e} order={i + 1} />
        ))}
      </ol>
    </Reveal>
  )
}

export default function Experience({ experience, education }) {
  const jobs = asList(experience).map((e) => ({
    Icon: Building,
    title: e.role,
    org: e.organization,
    location: e.location,
    period: e.period,
    points: e.highlights,
  }))
  const schools = asList(education).map((e) => ({
    Icon: Graduation,
    title: e.degree,
    org: e.institution,
    location: e.location,
    period: e.period,
    note: e.cgpa && `CGPA ${e.cgpa}`,
  }))

  if (!jobs.length && !schools.length) return null

  return (
    <Section id="experience" title="Experience & Education" grouped>
      <div className="mx-auto max-w-4xl space-y-14">
        {jobs.length > 0 && <Timeline title="Work Experience" entries={jobs} />}
        {schools.length > 0 && <Timeline title="Education" entries={schools} />}
      </div>
    </Section>
  )
}
