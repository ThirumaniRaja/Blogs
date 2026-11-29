import { useEffect } from 'react'
import { About } from './About'
import { Contact } from './Contact'
import { Education } from './Education'
import { Experience } from './Experience'
import { Hero } from './Hero'
import './portfolio.css'
import { profile } from './portfolio.data'
import { PortfolioFooter } from './PortfolioFooter'
import { Projects } from './Projects'
import { Skills } from './Skills'

const PAGE_TITLE = `${profile.name} | ${profile.designation}`
const PAGE_DESCRIPTION = `${profile.name} is a ${profile.designation} with 9+ years of experience building full stack applications with Java, Spring Boot, React, Angular, Node.js and PostgreSQL.`

export default function Portfolio() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = PAGE_TITLE

    let meta = document.querySelector('meta[name="description"]')
    const previousDescription = meta?.getAttribute('content') ?? null

    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', PAGE_DESCRIPTION)

    // Override the app-wide dark theme while this light portfolio page is mounted
    const previousBodyBackground = document.body.style.backgroundColor
    document.body.style.backgroundColor = '#F8FAFC'

    return () => {
      document.title = previousTitle
      if (meta && previousDescription !== null) {
        meta.setAttribute('content', previousDescription)
      }
      document.body.style.backgroundColor = previousBodyBackground
    }
  }, [])

  return (
    <div className="portfolio-page min-h-screen w-full">
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <PortfolioFooter />
    </div>
  )
}
