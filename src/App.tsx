import { useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import MarqueeBar from './components/MarqueeBar'
import Features from './components/Features'
import Categories from './components/Categories'
import Atelier from './components/Atelier'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

    const revealEl = (el: HTMLElement) => {
      const d = parseInt(el.getAttribute('data-reveal-delay') ?? '0', 10)
      el.style.transitionDelay = d + 'ms'
      el.style.opacity = '1'
      el.style.transform = 'none'
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              revealEl(e.target as HTMLElement)
              io.unobserve(e.target)
            }
          })
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
      )

      els.forEach((el) => io.observe(el))

      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const vh = window.innerHeight || 800
          els.forEach((el) => {
            const r = el.getBoundingClientRect()
            if (r.top < vh * 0.96 && r.bottom > 0) {
              revealEl(el)
              io.unobserve(el)
            }
          })
        })
      )

      const fb = setTimeout(() => els.forEach(revealEl), 1600)

      return () => {
        io.disconnect()
        clearTimeout(fb)
      }
    } else {
      els.forEach(revealEl)
    }
  }, [])

  return (
    <div style={{ position: 'relative', background: 'var(--ink)' }}>
      <Nav />
      <Hero />
      <MarqueeBar />
      <Features />
      <Categories />
      <Atelier />
      <Process />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}
