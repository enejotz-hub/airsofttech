const REVIEWS = [
  { initial: 'M', name: 'Maxime D.', role: 'Joueur AEG', text: "Accueil au top, conseils précis et atelier au top. Mon AEG n'a jamais aussi bien tiré depuis l'upgrade." },
  { initial: 'L', name: 'Laura V.', role: 'Gravure laser', text: "Gravure laser sur un couteau pour un cadeau : finition impeccable. Vrai travail de précision." },
  { initial: 'T', name: 'Thomas R.', role: 'Speedsoft / HPA', text: "Montage HPA nickel et réglages aux petits oignons. Des vrais passionnés qui savent de quoi ils parlent." },
]

export default function Testimonials() {
  return (
    <section id="avis" style={{ maxWidth: '1320px', margin: '0 auto', padding: '80px 28px 50px' }}>
      <div
        data-reveal
        style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity .85s cubic-bezier(.22,.61,.36,1),transform .85s cubic-bezier(.22,.61,.36,1)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '44px' }}
      >
        <div>
          <div style={{ fontFamily: 'var(--font-tech)', fontSize: '12px', letterSpacing: '.3em', color: 'var(--gold)', marginBottom: '14px' }}>[ 05 ] LA COMMUNAUTÉ</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(36px,4.5vw,60px)', lineHeight: .96, margin: 0, textTransform: 'uppercase' }}>Ils nous font confiance</h2>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontFamily: 'var(--font-tech)', color: 'var(--fg-2)', fontSize: '13px' }}>
          <span style={{ color: 'var(--gold)', fontSize: '16px', letterSpacing: '2px' }}>★★★★★</span> Avis vérifiés
        </div>
      </div>

      <div className="at-2col" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px' }}>
        {REVIEWS.map(({ initial, name, role, text }, i) => (
          <div
            key={name}
            data-reveal
            data-reveal-delay={i * 90}
            className="review-card"
            style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity .85s cubic-bezier(.22,.61,.36,1),transform .85s cubic-bezier(.22,.61,.36,1),border-color .3s', background: 'var(--surface)', border: '1px solid var(--line)', padding: '30px', display: 'flex', flexDirection: 'column' }}
          >
            <span style={{ color: 'var(--gold)', letterSpacing: '3px', marginBottom: '16px' }}>★★★★★</span>
            <p style={{ color: 'var(--fg)', fontSize: '15.5px', lineHeight: 1.6, margin: '0 0 24px' }}>{text}</p>
            <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ width: '38px', height: '38px', background: 'var(--surface-2)', border: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--gold)' }}>{initial}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '14px' }}>{name}</div>
                <div style={{ fontFamily: 'var(--font-tech)', fontSize: '11px', color: 'var(--fg-3)', letterSpacing: '.06em' }}>{role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
