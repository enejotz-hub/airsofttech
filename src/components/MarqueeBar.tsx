const ITEMS = ['Vente', 'Réparation', 'Upgrade', 'Custom', 'Impression 3D', 'Gravure Laser', 'Stippling', 'HPA']

function MarqueeRow() {
  return (
    <span style={{ display: 'flex' }}>
      {ITEMS.map((item, i) => (
        <span key={i} style={{ display: 'flex' }}>
          <span style={{ padding: '0 30px', color: '#000' }}>{item}</span>
          <span style={{ padding: '0 30px', color: '#000' }}>✦</span>
        </span>
      ))}
    </span>
  )
}

export default function MarqueeBar() {
  return (
    <div style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', background: 'var(--gold)', overflow: 'hidden', padding: '18px 0' }}>
      <div style={{ display: 'flex', width: 'max-content', animation: 'marquee 32s linear infinite', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '30px', letterSpacing: '.04em', textTransform: 'uppercase' }}>
        <MarqueeRow />
        <MarqueeRow />
      </div>
    </div>
  )
}
