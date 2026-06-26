const STEPS = [
  { n: '01', title: 'Diagnostic', desc: "Vous passez en boutique ou nous écrivez. On évalue le besoin." },
  { n: '02', title: 'Devis clair', desc: "Tarif et délai annoncés à l'avance. Aucune surprise." },
  { n: '03', title: 'Réalisation', desc: "Intervention à l'atelier par nos techniciens, testée au banc." },
  { n: '04', title: 'Récupération', desc: "On vous explique ce qui a été fait. Prête à jouer." },
]

export default function Process() {
  return (
    <section id="services" style={{ maxWidth: '1320px', margin: '0 auto', padding: '110px 28px 50px' }}>
      <div
        data-reveal
        style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity .85s cubic-bezier(.22,.61,.36,1),transform .85s cubic-bezier(.22,.61,.36,1)', textAlign: 'center', marginBottom: '64px' }}
      >
        <div style={{ fontFamily: 'var(--font-tech)', fontSize: '12px', letterSpacing: '.3em', color: 'var(--gold)', marginBottom: '14px' }}>[ 04 ] COMMENT ÇA MARCHE</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(36px,4.5vw,60px)', lineHeight: .96, margin: 0, textTransform: 'uppercase' }}>Simple, transparent, précis</h2>
      </div>

      <div className="at-feat-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '20px' }}>
        {STEPS.map(({ n, title, desc }, i) => (
          <div
            key={n}
            data-reveal
            data-reveal-delay={i * 90}
            style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity .85s cubic-bezier(.22,.61,.36,1),transform .85s cubic-bezier(.22,.61,.36,1)', position: 'relative', paddingTop: '30px' }}
          >
            <span style={{ position: 'absolute', top: 0, left: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '64px', lineHeight: .7, color: 'var(--surface-2)', WebkitTextStroke: '1px var(--line-2)' }}>{n}</span>
            <div style={{ position: 'relative', paddingTop: '40px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '22px', margin: '0 0 8px', textTransform: 'uppercase', color: 'var(--gold)' }}>{title}</h3>
              <p style={{ color: 'var(--fg-2)', fontSize: '14px', lineHeight: 1.55, margin: 0 }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
