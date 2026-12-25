import { asList } from '../utils/format'
import { ArrowUpRight, Calendar, Codeforces, LeetCode, MapPin, Trophy, Users } from './ui/Icons'
import Section, { Reveal, SubHeading } from './ui/Section'

const JUDGES = [
  { key: 'leetcode', name: 'LeetCode', Icon: LeetCode, tint: 'text-amber-500' },
  { key: 'codeforces', name: 'Codeforces', Icon: Codeforces, tint: 'text-blue-500' },
]

function RoleCard({ role, order }) {
  return (
    <article style={{ '--i': order }} className="rise card card-hover group overflow-hidden">
      <div className="relative overflow-hidden bg-neutral-950 p-6 sm:p-8">
        <div aria-hidden className="absolute inset-0 bg-radial-[at_85%_10%] from-amber-500/35 via-amber-400/5 to-transparent transition-transform duration-700 group-hover:scale-125" />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="badge">
              <Users size={12} />
              {role.role}
            </span>
            <h4 className="mt-4 text-2xl font-bold tracking-tight text-white">{role.organization}</h4>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-300">
              {[role.institution, role.location].filter(Boolean).length > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} />
                  {[role.institution, role.location].filter(Boolean).join(', ')}
                </span>
              )}
              {role.period && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} />
                  {role.period}
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {role.description && <p className="leading-relaxed text-gray-700 dark:text-gray-300">{role.description}</p>}
        {role.highlights?.length > 0 && (
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {role.highlights.map((h) => (
              <li key={h} className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-neutral-800 dark:bg-neutral-950">
                <Trophy size={18} className="text-amber-500 dark:text-amber-400" />
                <p className="mt-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300">{h}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

function RatingCard({ judge, order }) {
  const Tag = judge.profile ? 'a' : 'div'

  return (
    <Tag
      {...(judge.profile ? { href: judge.profile, target: '_blank', rel: 'noopener noreferrer' } : {})}
      style={{ '--i': order }}
      className="rise card card-hover group flex items-center gap-5 p-6"
    >
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gray-100 dark:bg-neutral-800">
        <judge.Icon size={28} className={`${judge.tint} icon-wave`} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-gray-600 dark:text-gray-400">{judge.name}</span>
        <span className="block text-3xl font-bold tracking-tight text-gray-900 dark:text-white">{judge.max_rating}</span>
        <span className="block text-sm text-gray-500">
          Max rating{judge.username ? ` · @${judge.username}` : ''}
        </span>
      </span>
      {judge.profile && (
        <ArrowUpRight size={18} className="shrink-0 text-gray-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-500" />
      )}
    </Tag>
  )
}

export default function Leadership({ leadership, competitiveProgramming }) {
  const roles = asList(leadership)
  const ratings = JUDGES.map((j) => ({ ...j, ...competitiveProgramming?.[j.key] })).filter((j) => j.max_rating)

  if (!roles.length && !ratings.length) return null

  return (
    <Section id="leadership" title="Leadership & Achievements" grouped>
      <div className="mx-auto max-w-5xl space-y-14">
        {roles.length > 0 && (
          <Reveal>
            <SubHeading>Leadership</SubHeading>
            <div className="space-y-6">
              {roles.map((r, i) => (
                <RoleCard key={`${r.role}-${r.organization}`} role={r} order={i} />
              ))}
            </div>
          </Reveal>
        )}

        {ratings.length > 0 && (
          <Reveal>
            <SubHeading>Competitive Programming</SubHeading>
            <div className="grid gap-6 sm:grid-cols-2">
              {ratings.map((r, i) => (
                <RatingCard key={r.key} judge={r} order={i} />
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </Section>
  )
}
