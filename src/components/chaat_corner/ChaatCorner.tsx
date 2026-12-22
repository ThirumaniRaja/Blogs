import { useEffect, useState } from 'react'
import { CartProvider } from '@/context/CartContext'
import { About } from './About'
import './chaatCorner.scss'
import { CartDrawer } from './CartDrawer'
import { shopInfo } from './chaatCorner.data'
import { ChaatFooter } from './ChaatFooter'
import { ChaatNavbar } from './ChaatNavbar'
import { Contact } from './Contact'
import { Gallery } from './Gallery'
import { Hero } from './Hero'
import { Highlights } from './Highlights'
import { Location } from './Location'
import { Menu } from './Menu'
import { Testimonials } from './Testimonials'

const PAGE_TITLE = `${shopInfo.name} | ${shopInfo.tagline}`
const PAGE_DESCRIPTION = shopInfo.description

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector(`meta[${attr}="${key}"]`)
  const previous = tag?.getAttribute('content') ?? null
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
  return { tag, previous, existed: previous !== null }
}

export default function ChaatCorner() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = PAGE_TITLE

    const metaTags = [
      setMetaTag('name', 'description', PAGE_DESCRIPTION),
      setMetaTag('property', 'og:title', PAGE_TITLE),
      setMetaTag('property', 'og:description', PAGE_DESCRIPTION),
      setMetaTag('property', 'og:type', 'website'),
    ]

    // Override the app-wide dark theme while this light chaat page is mounted
    const previousBodyBackground = document.body.style.backgroundColor
    document.body.style.backgroundColor = '#fff8ef'

    return () => {
      document.title = previousTitle
      for (const { tag, previous, existed } of metaTags) {
        if (existed && previous !== null) {
          tag.setAttribute('content', previous)
        }
      }
      document.body.style.backgroundColor = previousBodyBackground
    }
  }, [])

  const [isCartOpen, setCartOpen] = useState(false)

  return (
    <CartProvider>
      <div className="chaat-page min-h-screen w-full">
        <ChaatNavbar onOpenCart={() => setCartOpen(true)} />
        <main>
          <Hero />
          <Menu />
          <About />
          <Highlights />
          <Gallery />
          <Testimonials />
          <Location />
          <Contact />
        </main>
        <ChaatFooter />
        <CartDrawer open={isCartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </CartProvider>
  )
}
