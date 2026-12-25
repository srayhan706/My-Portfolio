import { useState, useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Research from './components/Research'
import Skills from './components/Skills'
import Leadership from './components/Leadership'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { asList } from './utils/format'

const portfolioUrl = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/portfolio`
  : '/portfolio.json'

// Page order; sections without data are left out of the nav.
const SECTIONS = [
  { id: 'about', label: 'About', has: (d) => asList(d.about?.summary).length > 0 },
  { id: 'experience', label: 'Experience', has: (d) => asList(d.experience).length + asList(d.education).length > 0 },
  { id: 'skills', label: 'Skills', has: (d) => Boolean(d.skills) },
  { id: 'projects', label: 'Projects', has: (d) => d.projects?.length > 0 },
  { id: 'research', label: 'Publications', has: (d) => Boolean(d.research) },
  { id: 'leadership', label: 'Leadership', has: (d) => Boolean(d.leadership || d.competitive_programming) },
  { id: 'contact', label: 'Contact', has: (d) => Boolean(d.contact) },
]

function LoadingScreen() {
  return (
    <div role="status" className="flex min-h-screen flex-col items-center justify-center gap-5 px-6">
      <div className="h-0.5 w-40 overflow-hidden rounded-full bg-gray-200 dark:bg-neutral-800">
        <div className="h-full w-1/2 rounded-full bg-blue-600 animate-[loader_1.1s_ease-in-out_infinite] dark:bg-blue-400" />
      </div>
      <p className="text-sm text-gray-500">Loading</p>
    </div>
  )
}

export default function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(portfolioUrl)
      .then((r) => {
        if (!r.ok) throw new Error('Failed to fetch portfolio')
        return r.json()
      })
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  // Sections render only after the fetch, so honour a deep link (e.g. /#research) once they exist.
  useEffect(() => {
    if (!data || !window.location.hash) return
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [data])

  if (loading) return <LoadingScreen />

  if (error || !data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center">
        <p className="font-medium">Could not load the portfolio.</p>
        <button type="button" onClick={() => window.location.reload()} className="btn btn-primary">
          Try again
        </button>
      </div>
    )
  }

  const links = SECTIONS.filter((s) => s.has(data))

  return (
    <>
      <Nav name={data.about?.name} links={links} resume={data.contact?.resume} />
      <main id="main">
        <Hero about={data.about} contact={data.contact} />
        <About about={data.about} />
        <Experience experience={data.experience} education={data.education} />
        <Skills skills={data.skills} />
        <Projects projects={data.projects} githubHref={data.contact?.github} />
        <Research research={data.research} />
        <Leadership leadership={data.leadership} competitiveProgramming={data.competitive_programming} />
        <Contact contact={data.contact} />
      </main>
      <Footer about={data.about} contact={data.contact} links={links} />
    </>
  )
}
