interface CategoryCard {
  label: string
  title: string
  subtitle?: string
  visualLabel: string
  big?: boolean
  delay?: number
}

const CATS: CategoryCard[] = [
  { label: '01 — AEG / GBB', title: 'Répliques longues', visualLabel: '[ visuel — répliques longues ]', big: true, delay: 0 },
  { label: '02 — AEG / GBB / CO2', title: 'Répliques\nde poing', visualLabel: '[ visuel — poing ]', delay: 90 },
  { label: '03 — CONSOMMABLES', title: 'Billes & gaz', visualLabel: '[ visuel — billes ]', delay: 0 },
  { label: '04 — OPTIQUES & PARTS', title: 'Accessoires', visualLabel: '[ visuel — accessoires ]', delay: 90 },
  { label: '05 — TENUE', title: 'Vêtements & équipements', visualLabel: '[ visuel — gear ]', delay: 180 },
]

export default function Categories() {
  const [big, ...small] = CATS

  return (
    <section id="categories" style={{ maxWidth: '1320px', margin: '0 auto', padding: '90px 28px 40px' }}>
      <div
        data-reveal
        style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity .85s cubic-bezier(.22,.61,.36,1),transform .85s cubic-bezier(.22,.61,.36,1)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '44px' }}
      >
        <div>
          <div style={{ fontFamily: 'var(--font-tech)', fontSize: '12px', letterSpacing: '.3em', color: 'var(--gold)', marginBottom: '14px' }}>[ 02 ] LA BOUTIQUE</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(36px,4.5vw,60px)', lineHeight: .96, margin: 0, textTransform: 'uppercase' }}>Explorez les catégories</h2>
        </div>
        <a href="#contact" style={{ fontFamily: 'var(--font-tech)', fontSize: '12.5px', letterSpacing: '.12em', color: 'var(--gold)', textDecoration: 'none', borderBottom: '1px solid var(--gold)', paddingBottom: '4px' }}>VOIR TOUT LE CATALOGUE →</a>
      </div>

      <div className="at-cat-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '16px' }}>
        {/* Big card */}
        <a
          href="#contact"
          data-reveal
          data-reveal-delay={big.delay}
          className="cat-card cat-card-big"
          style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity .85s cubic-bezier(.22,.61,.36,1),transform .85s cubic-bezier(.22,.61,.36,1),border-color .25s', gridColumn: 'span 4', textDecoration: 'none', position: 'relative', overflow: 'hidden', border: '1px solid var(--line)', minHeight: '340px', display: 'flex', background: 'repeating-linear-gradient(45deg,#141414,#141414 14px,#1c1c1c 14px,#1c1c1c 28px)' }}
        >
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 40%,rgba(0,0,0,.9))' }} />
          <div style={{ position: 'absolute', top: '18px', left: '20px', fontFamily: 'var(--font-tech)', fontSize: '10px', letterSpacing: '.18em', color: 'var(--fg-3)' }}>{big.visualLabel}</div>
          <div style={{ position: 'relative', alignSelf: 'flex-end', padding: '30px', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <span style={{ fontFamily: 'var(--font-tech)', fontSize: '11px', letterSpacing: '.2em', color: 'var(--gold)' }}>{big.label}</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(30px,3.4vw,46px)', margin: '8px 0 0', textTransform: 'uppercase', color: '#fff' }}>{big.title}</h3>
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '34px', color: 'var(--gold)' }}>→</span>
          </div>
        </a>

        {/* Small top card */}
        <a
          href="#contact"
          data-reveal
          data-reveal-delay={small[0].delay}
          className="cat-card cat-card-sm"
          style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity .85s cubic-bezier(.22,.61,.36,1),transform .85s cubic-bezier(.22,.61,.36,1),border-color .25s', gridColumn: 'span 2', textDecoration: 'none', position: 'relative', overflow: 'hidden', border: '1px solid var(--line)', minHeight: '340px', display: 'flex', background: 'repeating-linear-gradient(45deg,#141414,#141414 14px,#1c1c1c 14px,#1c1c1c 28px)' }}
        >
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 40%,rgba(0,0,0,.9))' }} />
          <div style={{ position: 'absolute', top: '18px', left: '20px', fontFamily: 'var(--font-tech)', fontSize: '10px', letterSpacing: '.18em', color: 'var(--fg-3)' }}>{small[0].visualLabel}</div>
          <div style={{ position: 'relative', alignSelf: 'flex-end', padding: '30px', width: '100%' }}>
            <span style={{ fontFamily: 'var(--font-tech)', fontSize: '11px', letterSpacing: '.2em', color: 'var(--gold)' }}>{small[0].label}</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '30px', margin: '8px 0 0', textTransform: 'uppercase', color: '#fff', lineHeight: .95 }}>
              {small[0].title.split('\n').map((line, i) => <span key={i} style={{ display: 'block' }}>{line}</span>)}
            </h3>
          </div>
        </a>

        {/* Bottom small cards */}
        {small.slice(1).map((cat) => (
          <a
            key={cat.label}
            href="#contact"
            data-reveal
            data-reveal-delay={cat.delay}
            className="cat-card cat-card-sm"
            style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity .85s cubic-bezier(.22,.61,.36,1),transform .85s cubic-bezier(.22,.61,.36,1),border-color .25s', gridColumn: 'span 2', textDecoration: 'none', position: 'relative', overflow: 'hidden', border: '1px solid var(--line)', minHeight: '280px', display: 'flex', background: 'repeating-linear-gradient(45deg,#141414,#141414 14px,#1c1c1c 14px,#1c1c1c 28px)' }}
          >
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 40%,rgba(0,0,0,.9))' }} />
            <div style={{ position: 'absolute', top: '18px', left: '20px', fontFamily: 'var(--font-tech)', fontSize: '10px', letterSpacing: '.18em', color: 'var(--fg-3)' }}>{cat.visualLabel}</div>
            <div style={{ position: 'relative', alignSelf: 'flex-end', padding: '26px', width: '100%' }}>
              <span style={{ fontFamily: 'var(--font-tech)', fontSize: '11px', letterSpacing: '.2em', color: 'var(--gold)' }}>{cat.label}</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '28px', margin: '8px 0 0', textTransform: 'uppercase', color: '#fff' }}>{cat.title}</h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
