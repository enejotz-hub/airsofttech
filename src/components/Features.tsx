const CARDS = [
  {
    icon: (
      <svg viewBox="0 0 40 40" width={38} height={38} style={{ marginBottom: 'auto' }}>
        <circle cx={20} cy={20} r={14} fill="none" stroke="var(--gold)" strokeWidth={2} />
        <path d="M20 8v6M20 26v6M8 20h6M26 20h6" stroke="var(--gold)" strokeWidth={2} />
        <circle cx={20} cy={20} r={3} fill="var(--gold)" />
      </svg>
    ),
    title: 'Service de précision',
    desc: 'Réglages au banc, contrôle joule, finitions soignées. Chaque réplique part au point.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" width={38} height={38} style={{ marginBottom: 'auto' }}>
        <path d="M20 5l13 7.5v15L20 35 7 27.5v-15z" fill="none" stroke="var(--gold)" strokeWidth={2} strokeLinejoin="round" />
        <path d="M20 5v30M7 12.5l13 7.5 13-7.5" stroke="var(--gold)" strokeWidth={2} />
      </svg>
    ),
    title: 'Atelier sur place',
    desc: "Réparation, upgrade, impression 3D et gravure laser réalisés directement en boutique.",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" width={38} height={38} style={{ marginBottom: 'auto' }}>
        <path d="M8 30c4-12 20-12 24 0" fill="none" stroke="var(--gold)" strokeWidth={2} strokeLinecap="round" />
        <circle cx={20} cy={13} r={6} fill="none" stroke="var(--gold)" strokeWidth={2} />
      </svg>
    ),
    title: 'Conseil expert',
    desc: "Débutant ou joueur confirmé : on vous oriente vers le bon matériel, sans survente.",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" width={38} height={38} style={{ marginBottom: 'auto' }}>
        <path d="M6 26h6l4-12 5 18 4-10 3 4h6" fill="none" stroke="var(--gold)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Speedsoft & HPA',
    desc: "Montages HPA, réglages speedsoft et préparation de répliques de compétition.",
  },
]

export default function Features() {
  return (
    <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '110px 28px 30px' }}>
      <div
        data-reveal
        style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity .85s cubic-bezier(.22,.61,.36,1),transform .85s cubic-bezier(.22,.61,.36,1)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px', marginBottom: '52px' }}
      >
        <div>
          <div style={{ fontFamily: 'var(--font-tech)', fontSize: '12px', letterSpacing: '.3em', color: 'var(--gold)', marginBottom: '14px' }}>[ 01 ] POURQUOI AIRSOFTECH</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(36px,4.5vw,60px)', lineHeight: .96, margin: 0, textTransform: 'uppercase', maxWidth: '620px' }}>Plus qu'une boutique,<br />un atelier de précision</h2>
        </div>
        <p style={{ maxWidth: '320px', color: 'var(--fg-2)', fontSize: '15px', lineHeight: 1.6, margin: 0 }}>Une équipe de passionnés qui vit l'airsoft. On vend, on répare, on améliore et on personnalise sur place.</p>
      </div>

      <div className="at-feat-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1px', background: 'var(--line)', border: '1px solid var(--line)' }}>
        {CARDS.map(({ icon, title, desc }, i) => (
          <div
            key={title}
            data-reveal
            data-reveal-delay={i * 90}
            className="feat-card"
            style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity .85s cubic-bezier(.22,.61,.36,1),transform .85s cubic-bezier(.22,.61,.36,1),background .3s', background: 'var(--ink)', padding: '34px 26px', minHeight: '230px', display: 'flex', flexDirection: 'column' }}
          >
            {icon}
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '23px', margin: '26px 0 8px', textTransform: 'uppercase' }}>{title}</h3>
            <p style={{ color: 'var(--fg-2)', fontSize: '14px', lineHeight: 1.55, margin: 0 }}>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
