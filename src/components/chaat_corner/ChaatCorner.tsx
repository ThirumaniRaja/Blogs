import { useEffect } from 'react'
import { About } from './About'
import './chaatCorner.css'
import { shopInfo } from './chaatCorner.data'
import { ChaatFooter } from './ChaatFooter'
import { ChaatNavbar } from './ChaatNavbar'
import { Hero } from './Hero'
import { Highlights } from './Highlights'
import { Location } from './Location'
import { Menu } from './Menu'
import { Testimonials } from './Testimonials'

const PAGE_TITLE = `${shopInfo.name} | ${shopInfo.tagline}`
const PAGE_DESCRIPTION = shopInfo.description

export default function ChaatCorner() {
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

    // Override the app-wide dark theme while this light chaat page is mounted
    const previousBodyBackground = document.body.style.backgroundColor
    document.body.style.backgroundColor = '#fff8ef'

    return () => {
      document.title = previousTitle
      if (meta && previousDescription !== null) {
        meta.setAttribute('content', previousDescription)
      }
      document.body.style.backgroundColor = previousBodyBackground
    }
  }, [])

  return (
    <div className="chaat-page min-h-screen w-full">
      <ChaatNavbar />
      <main>
        <Hero />
        <Menu />
        <About />
        <Highlights />
        <Testimonials />
        <Location />
      </main>
      <ChaatFooter />
    </div>
  )
}
