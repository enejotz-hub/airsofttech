import { useRef, useState, useEffect } from 'react'

const navItems: [string, string][] = [
  ['#categories', 'BOUTIQUE'],
  ['#atelier', 'ATELIER'],
  ['#services', 'SERVICES'],
  ['#avis', 'AVIS'],
  ['#contact', 'CONTACT'],
]

export default function Nav() {
  const navRef = useRef<HTMLElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen((prev) => {
      const next = !prev
      document.body.style.overflow = next ? 'hidden' : ''
      return next
    })
  }

  useEffect(() => {
    const onScroll = () => {
      const nav = navRef.current
      if (!nav) return
      if (window.scrollY > 24) {
        nav.style.background = 'rgba(0,0,0,.82)'
        nav.style.backdropFilter = 'blur(10px)'
        nav.style.borderBottomColor = 'var(--line)'
      } else {
        nav.style.background = 'transparent'
        nav.style.backdropFilter = 'none'
        nav.style.borderBottomColor = 'transparent'
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <>
      <header
        ref={navRef}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 60,
          transition: 'background .4s ease,border-color .4s ease,backdrop-filter .4s ease',
          borderBottom: '1px solid transparent',
        }}
      >
        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '14px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px' }}>
          <a href="#accueil" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <img src="/assets/logo-airsoftech.png" alt="Airsoftech" width={42} height={42} style={{ display: 'block', flex: 'none', width: '42px', height: '42px', objectFit: 'contain' }} />
            <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 0.92 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '21px', letterSpacing: '.06em', color: '#fff' }}>AIRSOFTECH</span>
              <span style={{ fontFamily: 'var(--font-tech)', fontSize: '8.5px', letterSpacing: '.42em', color: 'var(--gold)', fontWeight: 500 }}>LE SERVICE DE PRÉCISION</span>
            </span>
          </a>

          <nav className="at-nav-desk" style={{ display: 'flex', alignItems: 'center', gap: '34px', fontFamily: 'var(--font-tech)', fontSize: '12.5px', letterSpacing: '.14em', fontWeight: 500 }}>
            {navItems.map(([href, label]) => (
              <a key={href} href={href} className="nav-link" style={{ color: 'var(--fg-2)', textDecoration: 'none', transition: 'color .25s' }}>{label}</a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <a href="tel:0532629735" className="at-nav-desk" style={{ fontFamily: 'var(--font-tech)', fontSize: '12.5px', letterSpacing: '.08em', color: 'var(--fg)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '7px', whiteSpace: 'nowrap' }}>
              <span style={{ width: '6px', height: '6px', background: 'var(--gold)', borderRadius: '50%', display: 'inline-block', animation: 'blink 2s infinite' }} />
              05 32 62 97 35
            </a>
            <a
              href="#contact"
              className="at-nav-desk btn-gold"
              style={{ fontFamily: 'var(--font-tech)', fontWeight: 600, fontSize: '12px', letterSpacing: '.12em', color: '#000', background: 'var(--gold)', padding: '11px 18px', textDecoration: 'none', clipPath: 'polygon(0 0,100% 0,100% 100%,8px 100%,0 calc(100% - 8px))', transition: 'background .25s,transform .25s' }}
            >
              RÉSERVER
            </a>
            <button
              className="at-burger"
              onClick={toggleMenu}
              aria-label="Menu"
              style={{ display: 'none', width: '42px', height: '42px', alignItems: 'center', justifyContent: 'center', background: 'var(--surface)', border: '1px solid var(--line)', cursor: 'pointer', flexDirection: 'column', gap: '5px' }}
            >
              <span style={{ width: '18px', height: '2px', background: '#fff', display: 'block' }} />
              <span style={{ width: '18px', height: '2px', background: '#fff', display: 'block' }} />
              <span style={{ width: '12px', height: '2px', background: 'var(--gold)', display: 'block' }} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 70,
        background: 'rgba(0,0,0,.97)', backdropFilter: 'blur(6px)',
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform .45s cubic-bezier(.7,0,.2,1)',
        display: 'flex', flexDirection: 'column', padding: '26px 28px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '20px', letterSpacing: '.06em' }}>AIRSOFTECH</span>
          <button onClick={toggleMenu} aria-label="Fermer" style={{ width: '42px', height: '42px', background: 'var(--surface)', border: '1px solid var(--line)', color: '#fff', fontSize: '20px', cursor: 'pointer', fontFamily: 'var(--font-tech)' }}>✕</button>
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '38px', letterSpacing: '.02em' }}>
          {[['#categories', 'Boutique'], ['#atelier', 'Atelier'], ['#services', 'Services'], ['#avis', 'Avis'], ['#contact', 'Contact']].map(([href, label]) => (
            <a key={href} href={href} onClick={toggleMenu} style={{ color: '#fff', textDecoration: 'none', padding: '10px 0', borderBottom: '1px solid var(--line)' }}>{label}</a>
          ))}
        </nav>
        <a href="tel:0532629735" style={{ marginTop: 'auto', fontFamily: 'var(--font-tech)', color: 'var(--gold)', textDecoration: 'none', fontSize: '18px', letterSpacing: '.06em' }}>05 32 62 97 35</a>
      </div>
    </>
  )
}
