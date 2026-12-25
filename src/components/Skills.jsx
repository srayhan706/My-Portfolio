import {
  SiC,
  SiCplusplus,
  SiCss,
  SiDigitalocean,
  SiDocker,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGnubash,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiKubernetes,
  SiLatex,
  SiLinux,
  SiMysql,
  SiNextdotjs,
  SiPerl,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSpringboot,
  SiSpringsecurity,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import { TbApi, TbCode, TbDatabase, TbInfinity, TbKey, TbServer } from 'react-icons/tb'
import Section, { Reveal, SubHeading } from './ui/Section'

const GROUPS = [
  { keys: ['programming_languages', 'languages'], title: 'Programming Languages' },
  { keys: ['backend', 'frameworks'], title: 'Backend Development' },
  { keys: ['frontend'], title: 'Frontend Development' },
  { keys: ['databases'], title: 'Databases' },
  { keys: ['devops', 'platforms'], title: 'DevOps & Deployment' },
  { keys: ['scripting_automation'], title: 'Scripting & Automation' },
  { keys: ['tools'], title: 'Tools & Version Control' },
]

// Lower-cased skill name -> icon. Anything unlisted gets a generic code icon.
const ICONS = {
  java: FaJava,
  python: SiPython,
  c: SiC,
  'c++': SiCplusplus,
  javascript: SiJavascript,
  perl: SiPerl,
  'perl scripting': SiPerl,
  'spring boot': SiSpringboot,
  'spring security': SiSpringsecurity,
  fastapi: SiFastapi,
  flask: SiFlask,
  'restful apis': TbApi,
  'rest apis': TbApi,
  jwt: SiJsonwebtokens,
  'oauth 2.0': TbKey,
  'react.js': SiReact,
  react: SiReact,
  'next.js': SiNextdotjs,
  html5: SiHtml5,
  css3: SiCss,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  sql: TbDatabase,
  docker: SiDocker,
  kubernetes: SiKubernetes,
  linux: SiLinux,
  'ci/cd': TbInfinity,
  'github actions': SiGithubactions,
  digitalocean: SiDigitalocean,
  'vps deployment': TbServer,
  'bash scripting': SiGnubash,
  bash: SiGnubash,
  git: SiGit,
  github: SiGithub,
  latex: SiLatex,
}

function Group({ title, items }) {
  return (
    <Reveal>
      <SubHeading>{title}</SubHeading>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {items.map((item, i) => {
          const Icon = ICONS[item.toLowerCase()] ?? TbCode
          return (
            <li
              key={item}
              style={{ '--i': i }}
              className="pop group flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 shadow-md transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:border-blue-400/60 hover:shadow-2xl dark:border-neutral-700 dark:bg-neutral-950 dark:hover:border-blue-400/40"
            >
              <span className="icon-wave shrink-0 text-gray-900 transition-colors duration-300 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                <Icon size={24} aria-hidden />
              </span>
              <span className="min-w-0 font-roboto text-sm font-medium text-gray-700 dark:text-gray-300">{item}</span>
            </li>
          )
        })}
      </ul>
    </Reveal>
  )
}

export default function Skills({ skills }) {
  if (!skills) return null

  const groups = GROUPS.map((g) => ({
    ...g,
    items: g.keys.flatMap((k) => skills[k] ?? []),
  })).filter((g) => g.items.length)

  if (!groups.length) return null

  return (
    <Section id="skills" title="Skills" grouped>
      <div className="space-y-14">
        {groups.map((g) => (
          <Group key={g.title} title={g.title} items={g.items} />
        ))}
      </div>
    </Section>
  )
}
