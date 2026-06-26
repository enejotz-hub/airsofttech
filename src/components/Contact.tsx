export default function Contact() {
  return (
    <section id="contact" style={{ position: 'relative', marginTop: '60px', overflow: 'hidden', borderTop: '1px solid var(--line)' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(90% 120% at 80% 0%,var(--gold-glow),transparent 55%),var(--ink-2)' }} />
      <div style={{ position: 'absolute', right: '-110px', top: '-110px', width: '400px', height: '400px', opacity: .1, animation: 'spin 50s linear infinite' }}>
        <img src="/assets/logo-airsoftech.png" alt="" width={400} height={400} style={{ display: 'block', width: '400px', height: '400px', objectFit: 'contain' }} />
      </div>

      <div style={{ position: 'relative', maxWidth: '1320px', margin: '0 auto', padding: '100px 28px' }}>
        <div className="at-2col" style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: '60px', alignItems: 'center' }}>

          {/* Left */}
          <div data-reveal style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity .85s cubic-bezier(.22,.61,.36,1),transform .85s cubic-bezier(.22,.61,.36,1)' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(48px,7vw,104px)', lineHeight: .85, margin: 0, textTransform: 'uppercase' }}>Passez<br />en boutique</h2>
            <p style={{ color: 'var(--fg-2)', fontSize: '17px', lineHeight: 1.6, margin: '28px 0 36px', maxWidth: '440px' }}>
              Réservez une réplique en ligne, prenez rendez-vous pour une gravure laser ou un upgrade, ou venez simplement discuter matos avec l'équipe.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              <a href="#" className="btn-gold" style={{ fontFamily: 'var(--font-tech)', fontWeight: 600, fontSize: '13px', letterSpacing: '.1em', color: '#000', background: 'var(--gold)', padding: '16px 26px', textDecoration: 'none', clipPath: 'polygon(0 0,100% 0,100% 100%,12px 100%,0 calc(100% - 12px))', transition: 'transform .25s,background .25s' }}>
                RÉSERVER EN LIGNE →
              </a>
              <a href="#" className="btn-outline-only" style={{ fontFamily: 'var(--font-tech)', fontWeight: 600, fontSize: '13px', letterSpacing: '.1em', color: '#fff', padding: '16px 26px', textDecoration: 'none', border: '1px solid var(--line-2)', transition: 'border-color .25s' }}>
                RDV GRAVURE / UPGRADE
              </a>
            </div>
          </div>

          {/* Right — info card */}
          <div data-reveal data-reveal-delay="120" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity .85s cubic-bezier(.22,.61,.36,1),transform .85s cubic-bezier(.22,.61,.36,1)', border: '1px solid var(--line)', background: 'rgba(10,10,11,.6)', backdropFilter: 'blur(4px)' }}>
            {/* Map placeholder */}
            <div style={{ aspectRatio: '16/10', background: 'repeating-linear-gradient(45deg,#141414,#141414 13px,#1c1c1c 13px,#1c1c1c 26px)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid var(--line)' }}>
              <svg viewBox="0 0 40 40" width={40} height={40} style={{ opacity: .6 }}>
                <path d="M20 4c-7 0-12 5-12 12 0 8 12 20 12 20s12-12 12-20c0-7-5-12-12-12z" fill="none" stroke="var(--gold)" strokeWidth={2} />
                <circle cx={20} cy={16} r={4} fill="none" stroke="var(--gold)" strokeWidth={2} />
              </svg>
              <span style={{ position: 'absolute', bottom: '12px', left: '14px', fontFamily: 'var(--font-tech)', fontSize: '10px', letterSpacing: '.16em', color: 'var(--fg-3)' }}>[ carte — localisation boutique ]</span>
            </div>
            {/* Info */}
            <div style={{ padding: '26px 28px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--line)', paddingBottom: '16px' }}>
                <span style={{ fontFamily: 'var(--font-tech)', fontSize: '11px', letterSpacing: '.16em', color: 'var(--fg-3)' }}>TÉLÉPHONE</span>
                <a href="tel:0532629735" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '20px', color: 'var(--gold)', textDecoration: 'none' }}>05 32 62 97 35</a>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--line)', paddingBottom: '16px' }}>
                <span style={{ fontFamily: 'var(--font-tech)', fontSize: '11px', letterSpacing: '.16em', color: 'var(--fg-3)' }}>SITE</span>
                <span style={{ fontWeight: 600, fontSize: '15px' }}>www.airsoftech.fr</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ fontFamily: 'var(--font-tech)', fontSize: '11px', letterSpacing: '.16em', color: 'var(--fg-3)' }}>HORAIRES</span>
                <span style={{ fontSize: '14px', textAlign: 'right', lineHeight: 1.5, color: 'var(--fg-2)' }}>Mar – Sam<br />10h – 12h · 14h – 19h</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
