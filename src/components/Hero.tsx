import type React from 'react'
import Hero3DViewer from './Hero3DViewer'

const REVEAL = (delay: number): React.CSSProperties => ({
  opacity: 0,
  transform: 'translateY(28px)',
  transition: 'opacity .8s cubic-bezier(.22,.61,.36,1),transform .8s cubic-bezier(.22,.61,.36,1)',
  transitionDelay: delay + 'ms',
})

export default function Hero() {
  return (
    <section id="accueil" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden', padding: '120px 0 60px' }}>

      {/* Background layers */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 90% at 18% 8%,var(--gold-glow),transparent 55%),radial-gradient(90% 80% at 90% 100%,rgba(224,150,46,.06),transparent 60%),var(--ink)' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px)', backgroundSize: '64px 64px', opacity: .5, maskImage: 'radial-gradient(120% 90% at 50% 30%,#000,transparent 80%)' }} />
      <div style={{ position: 'absolute', right: '-150px', top: '50%', transform: 'translateY(-50%)', width: '600px', height: '600px', opacity: .06, animation: 'spin 60s linear infinite' }}>
        <img src="/assets/logo-airsoftech.png" alt="" width={620} height={620} style={{ display: 'block', width: '620px', height: '620px', objectFit: 'contain' }} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '30px', background: 'linear-gradient(180deg,rgba(224,150,46,.18),transparent)', animation: 'scan 7s linear infinite', pointerEvents: 'none' }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 5, maxWidth: '1320px', margin: '0 auto', padding: '0 28px', width: '100%' }}>
        <div className="at-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.15fr .85fr', gap: '48px', alignItems: 'center' }}>

          {/* Left column */}
          <div>
            <div data-reveal data-reveal-delay="40" style={{ ...REVEAL(40), display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '26px' }}>
              <span style={{ width: '46px', height: '1px', background: 'var(--gold)' }} />
              <span style={{ fontFamily: 'var(--font-tech)', fontSize: '12px', letterSpacing: '.34em', color: 'var(--gold)', fontWeight: 600 }}>SPÉCIALISTE DU TIR DE LOISIR</span>
            </div>

            <h1 className="at-h1" style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(64px,8.4vw,138px)', lineHeight: .86, letterSpacing: '-.01em', margin: 0, color: '#fff', textTransform: 'uppercase' }}>
              <span data-reveal data-reveal-delay="120" style={{ ...REVEAL(120), display: 'block' }}>Le service</span>
              <span data-reveal data-reveal-delay="220" style={{ ...REVEAL(220), display: 'block' }}>
                de <span style={{ color: 'var(--gold)', position: 'relative' }}>
                  précision
                  <svg viewBox="0 0 24 24" width={34} height={34} style={{ position: 'absolute', right: '-46px', top: '6px', animation: 'spinrev 12s linear infinite' }}>
                    <circle cx={12} cy={12} r={10} fill="none" stroke="var(--gold)" strokeWidth={1} />
                    <path d="M12 2v5M12 17v5M2 12h5M17 12h5" stroke="var(--gold)" strokeWidth={1.4} />
                    <circle cx={12} cy={12} r={2} fill="var(--gold)" />
                  </svg>
                </span>
              </span>
            </h1>

            <p data-reveal data-reveal-delay="320" style={{ ...REVEAL(320), maxWidth: '520px', color: 'var(--fg-2)', fontSize: '17px', lineHeight: 1.6, margin: '28px 0 0' }}>
              Boutique d'airsoft & atelier technique. Vente de répliques, réparation, upgrade, custom, impression 3D et gravure laser — par des passionnés, pour des passionnés.
            </p>

            <div data-reveal data-reveal-delay="420" style={{ ...REVEAL(420), display: 'flex', flexWrap: 'wrap', gap: '14px', marginTop: '36px' }}>
              <a href="#categories" className="btn-gold" style={{ fontFamily: 'var(--font-tech)', fontWeight: 600, fontSize: '13px', letterSpacing: '.1em', color: '#000', background: 'var(--gold)', padding: '16px 26px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '10px', clipPath: 'polygon(0 0,100% 0,100% 100%,12px 100%,0 calc(100% - 12px))', transition: 'transform .25s,background .25s' }}>
                RÉSERVER UNE RÉPLIQUE <span style={{ fontSize: '16px' }}>→</span>
              </a>
              <a href="#contact" className="btn-outline" style={{ fontFamily: 'var(--font-tech)', fontWeight: 600, fontSize: '13px', letterSpacing: '.1em', color: '#fff', background: 'transparent', padding: '16px 26px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '10px', border: '1px solid var(--line-2)', transition: 'border-color .25s,background .25s' }}>
                VENIR EN BOUTIQUE
              </a>
            </div>

            <div data-reveal data-reveal-delay="520" style={{ ...REVEAL(520), display: 'flex', flexWrap: 'wrap', gap: '28px', marginTop: '46px' }}>
              {['Atelier sur place', 'Conseil expert', 'Upgrade & custom'].map((label) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: 'var(--gold)', fontFamily: 'var(--font-tech)' }}>◆</span>
                  <span style={{ fontFamily: 'var(--font-tech)', fontSize: '12px', letterSpacing: '.08em', color: 'var(--fg-2)' }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — framed visual */}
          <div className="at-hero-frame" data-reveal data-reveal-delay="400" style={{ ...REVEAL(400), position: 'relative', transitionDuration: '.9s' }}>
            <div style={{ position: 'absolute', inset: '-1px', border: '1px solid var(--line-2)', pointerEvents: 'none' }} />
            <span style={{ position: 'absolute', top: '-7px', left: '-7px', width: '16px', height: '16px', borderTop: '2px solid var(--gold)', borderLeft: '2px solid var(--gold)' }} />
            <span style={{ position: 'absolute', top: '-7px', right: '-7px', width: '16px', height: '16px', borderTop: '2px solid var(--gold)', borderRight: '2px solid var(--gold)' }} />
            <span style={{ position: 'absolute', bottom: '-7px', left: '-7px', width: '16px', height: '16px', borderBottom: '2px solid var(--gold)', borderLeft: '2px solid var(--gold)' }} />
            <span style={{ position: 'absolute', bottom: '-7px', right: '-7px', width: '16px', height: '16px', borderBottom: '2px solid var(--gold)', borderRight: '2px solid var(--gold)' }} />
            <Hero3DViewer />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: 'absolute', left: '28px', bottom: '26px', display: 'flex', alignItems: 'center', gap: '12px', fontFamily: 'var(--font-tech)', fontSize: '11px', letterSpacing: '.2em', color: 'var(--fg-3)' }}>
        <span style={{ width: '1px', height: '34px', background: 'linear-gradient(var(--gold),transparent)' }} />
        SCROLL
      </div>

      {/* Social links */}
      <div style={{ position: 'absolute', right: '28px', bottom: '26px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
        <span style={{ writingMode: 'vertical-rl', fontFamily: 'var(--font-tech)', fontSize: '11px', letterSpacing: '.28em', color: 'var(--fg-3)' }}>SUIVEZ-NOUS</span>
        <span style={{ width: '1px', height: '30px', background: 'var(--line-2)' }} />
        <a href="#" aria-label="Facebook" className="social-icon-link" style={{ display: 'block', opacity: .85, transition: 'opacity .2s' }}>
          <img src="/assets/facebook.png" alt="Facebook" width={20} height={20} style={{ display: 'block', width: '20px', height: '20px', objectFit: 'contain' }} />
        </a>
        <a href="#" aria-label="Instagram" className="social-icon-link" style={{ display: 'block', opacity: .85, transition: 'opacity .2s' }}>
          <img src="/assets/instagram.png" alt="Instagram" width={20} height={20} style={{ display: 'block', width: '20px', height: '20px', objectFit: 'contain', borderRadius: '5px' }} />
        </a>
      </div>
    </section>
  )
}
