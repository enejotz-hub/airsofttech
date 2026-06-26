const SERVICES = [
  { n: '01', title: 'Réparation', desc: "Panne mécanique ou électronique, gearbox, hop-up, câblage — on remet en état.", delay: 0 },
  { n: '02', title: 'Upgrade & HPA', desc: "Optimisation des performances, montages HPA, réglages joule et précision.", delay: 60 },
  { n: '03', title: 'Custom & stippling', desc: "Personnalisation esthétique, grip stippling, finitions uniques sur mesure.", delay: 120 },
  { n: '04', title: 'Impression 3D', desc: "Pièces sur mesure, accessoires et prototypes imprimés à la demande.", delay: 180 },
  { n: '05', title: 'Gravure laser', desc: "Répliques, couteaux, bijoux et objets personnalisés gravés au laser, avec précision.", delay: 240, signature: true },
]

export default function Atelier() {
  return (
    <section id="atelier" style={{ position: 'relative', marginTop: '80px', background: 'var(--ink-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
      {/* Vertical grid lines */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(90deg,var(--line) 1px,transparent 1px)', backgroundSize: '80px 100%', opacity: .4, pointerEvents: 'none' }} />

      {/* Radial glow */}
      <div style={{ position: 'absolute', top: '5%', left: '50%', transform: 'translateX(-50%)', width: '580px', height: '580px', background: 'radial-gradient(circle,var(--gold-glow),transparent 66%)', opacity: .5, pointerEvents: 'none' }} />

      {/* Blueprint SVG */}
      <div className="at-blueprint" aria-hidden="true" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '1180px', maxWidth: '94%', opacity: .05, pointerEvents: 'none', color: 'var(--gold)' }}>
        <svg viewBox="0 0 780 920" width="100%" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
          <rect x={40} y={40} width={700} height={840} strokeWidth={1.4} strokeDasharray="2 8" opacity={.7} />
          <path d="M40 78V40h38M702 40h38v38M740 842v38h-38M78 880H40v-38" strokeWidth={2} />
          <g strokeWidth={1.4} opacity={.8}>
            <path d="M80 60h620" />
            <path d="M100 60v10M140 60v16M180 60v10M220 60v16M260 60v10M300 60v16M340 60v10M380 60v16M420 60v10M460 60v16M500 60v10M540 60v16M580 60v10M620 60v16M660 60v10" />
          </g>
          <g style={{ transformBox: 'fill-box', transformOrigin: 'center', animation: 'spin 120s linear infinite' }}>
            <circle cx={300} cy={360} r={160} strokeWidth={22} strokeDasharray="13 16" />
            <circle cx={300} cy={360} r={138} strokeWidth={2} />
            <circle cx={300} cy={360} r={78} strokeWidth={1.6} />
            <circle cx={300} cy={360} r={26} strokeWidth={2.4} />
            <path d="M300 86V234M300 486v148M26 360h148M426 360h148" strokeWidth={1.4} />
            <path d="M210 270l60 60M390 270l-60 60M210 450l60-60M390 450l-60-60" strokeWidth={1.4} />
          </g>
          <g style={{ transformBox: 'fill-box', transformOrigin: 'center', animation: 'spinrev 80s linear infinite' }}>
            <circle cx={500} cy={520} r={92} strokeWidth={16} strokeDasharray="10 13" />
            <circle cx={500} cy={520} r={74} strokeWidth={1.6} />
            <circle cx={500} cy={520} r={18} strokeWidth={2} />
          </g>
          <g strokeWidth={1.6} opacity={.9}>
            <circle cx={220} cy={690} r={92} />
            <circle cx={220} cy={690} r={58} strokeDasharray="4 8" />
            <path d="M220 568v52M220 760v52M98 690h52M290 690h52" />
            <circle cx={220} cy={690} r={5} fill="currentColor" stroke="none" />
          </g>
          <g strokeWidth={1.6}>
            <rect x={560} y={150} width={150} height={78} rx={4} />
            <path d="M560 189h150" />
            <circle cx={588} cy={170} r={6} /><circle cx={682} cy={170} r={6} />
            <circle cx={588} cy={208} r={6} /><circle cx={682} cy={208} r={6} />
          </g>
          <g strokeWidth={1.4}>
            <path d="M140 822h320" />
            <path d="M140 814v16M460 814v16" />
            <path d="M150 818l-10 4 10 4M450 818l10 4-10 4" />
          </g>
          <g strokeWidth={1.4}>
            <path d="M96 200v300" />
            <path d="M88 200h16M88 500h16" />
          </g>
          <g fill="currentColor" stroke="none" fontFamily="'Chakra Petch',monospace" letterSpacing="2">
            <text x={300} y={846} fontSize={15} textAnchor="middle">Ø 320.0</text>
            <text x={110} y={356} fontSize={15} textAnchor="middle" transform="rotate(-90 110 356)">L 300.0</text>
            <text x={560} y={262} fontSize={14}>CYLINDER · M120</text>
            <text x={222} y={694} fontSize={13} textAnchor="middle">6.04</text>
            <text x={58} y={74} fontSize={13}>AIRSOFTECH · SCHÉMA TECHNIQUE</text>
            <text x={600} y={74} fontSize={13}>REV.03</text>
            <text x={612} y={864} fontSize={14}>1.49 J</text>
          </g>
        </svg>
      </div>

      <div style={{ position: 'relative', maxWidth: '1320px', margin: '0 auto', padding: '100px 28px' }}>
        {/* Header */}
        <div
          data-reveal
          style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity .85s cubic-bezier(.22,.61,.36,1),transform .85s cubic-bezier(.22,.61,.36,1)', maxWidth: '760px', margin: '0 auto', textAlign: 'center' }}
        >
          <div style={{ fontFamily: 'var(--font-tech)', fontSize: '12px', letterSpacing: '.3em', color: 'var(--gold)', marginBottom: '14px' }}>[ 03 ] L'ATELIER</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(40px,5vw,68px)', lineHeight: .92, margin: 0, textTransform: 'uppercase' }}>Le savoir-faire technique</h2>
          <p style={{ color: 'var(--fg-2)', fontSize: '16px', lineHeight: 1.65, margin: '24px auto 30px', maxWidth: '520px' }}>De la simple réparation au custom complet : nos techniciens interviennent sur toutes les répliques. Diagnostic, devis clair, exécution propre.</p>
          <a
            href="#contact"
            className="btn-gold"
            style={{ fontFamily: 'var(--font-tech)', fontWeight: 600, fontSize: '13px', letterSpacing: '.1em', color: '#000', background: 'var(--gold)', padding: '15px 24px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '10px', clipPath: 'polygon(0 0,100% 0,100% 100%,12px 100%,0 calc(100% - 12px))', transition: 'background .25s,transform .25s' }}
          >
            PRENDRE RENDEZ-VOUS →
          </a>
        </div>

        {/* Services list */}
        <div style={{ maxWidth: '920px', margin: '54px auto 0', width: '100%', display: 'flex', flexDirection: 'column' }}>
          {SERVICES.map(({ n, title, desc, delay, signature }) => (
            <div
              key={n}
              data-reveal
              data-reveal-delay={delay}
              className="service-row"
              style={{
                opacity: 0, transform: 'translateY(30px)',
                transition: 'opacity .85s cubic-bezier(.22,.61,.36,1),transform .85s cubic-bezier(.22,.61,.36,1),padding .3s',
                display: 'grid', gridTemplateColumns: '64px 1fr auto', gap: '20px', alignItems: 'center',
                padding: '28px 4px',
                borderTop: '1px solid var(--line)',
                ...(n === '05' ? { borderBottom: '1px solid var(--line)', background: 'linear-gradient(90deg,rgba(224,150,46,.06),transparent)' } : {}),
              }}
            >
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '20px', color: 'var(--gold)' }}>{n}</span>
              <div>
                {signature && <div style={{ fontFamily: 'var(--font-tech)', fontSize: '10px', letterSpacing: '.2em', color: 'var(--gold)', marginBottom: '6px' }}>★ SERVICE SIGNATURE</div>}
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '28px', margin: 0, textTransform: 'uppercase' }}>{title}</h3>
                <p style={{ color: 'var(--fg-2)', fontSize: '14px', margin: '6px 0 0', lineHeight: 1.5 }}>{desc}</p>
              </div>
              <span style={{ color: 'var(--gold)', fontSize: '22px' }}>→</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
