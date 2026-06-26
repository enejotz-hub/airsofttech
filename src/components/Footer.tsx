const SHOP_LINKS = ['Répliques longues', 'Répliques de poing', 'Billes & gaz', 'Accessoires', 'Vêtements & gear']
const ATELIER_LINKS = ['Réparation', 'Upgrade & HPA', 'Custom & stippling', 'Impression 3D', 'Gravure laser']

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--line)', background: 'var(--ink)', padding: '64px 28px 32px' }}>
      <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
        <div className="at-footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: '40px', paddingBottom: '48px', borderBottom: '1px solid var(--line)' }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
              <img src="/assets/logo-airsoftech.png" alt="Airsoftech" width={40} height={40} style={{ display: 'block', flex: 'none', width: '40px', height: '40px', objectFit: 'contain' }} />
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '20px', letterSpacing: '.06em' }}>AIRSOFTECH</span>
            </div>
            <p style={{ color: 'var(--fg-2)', fontSize: '14px', lineHeight: 1.6, maxWidth: '300px', margin: '0 0 20px' }}>
              Boutique & atelier d'airsoft. Le service de précision : vente, réparation, upgrade, custom, impression 3D et gravure laser.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <a href="#" aria-label="Facebook" className="footer-social" style={{ width: '38px', height: '38px', border: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', transition: 'border-color .25s' }}>
                <img src="/assets/facebook.png" alt="Facebook" width={19} height={19} style={{ display: 'block', width: '19px', height: '19px', objectFit: 'contain' }} />
              </a>
              <a href="#" aria-label="Instagram" className="footer-social" style={{ width: '38px', height: '38px', border: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', transition: 'border-color .25s' }}>
                <img src="/assets/instagram.png" alt="Instagram" width={19} height={19} style={{ display: 'block', width: '19px', height: '19px', objectFit: 'contain', borderRadius: '5px' }} />
              </a>
              <a href="#" className="footer-yt" style={{ width: '38px', height: '38px', border: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--fg-2)', textDecoration: 'none', fontFamily: 'var(--font-tech)', fontSize: '12px', transition: 'all .25s' }}>YT</a>
            </div>
          </div>

          {/* Boutique */}
          <div>
            <div style={{ fontFamily: 'var(--font-tech)', fontSize: '11px', letterSpacing: '.2em', color: 'var(--gold)', marginBottom: '18px' }}>BOUTIQUE</div>
            {SHOP_LINKS.map((label) => (
              <a key={label} href="#categories" className="footer-link" style={{ display: 'block', color: 'var(--fg-2)', textDecoration: 'none', fontSize: '14px', marginBottom: '12px', transition: 'color .2s' }}>{label}</a>
            ))}
          </div>

          {/* Atelier */}
          <div>
            <div style={{ fontFamily: 'var(--font-tech)', fontSize: '11px', letterSpacing: '.2em', color: 'var(--gold)', marginBottom: '18px' }}>ATELIER</div>
            {ATELIER_LINKS.map((label) => (
              <a key={label} href="#atelier" className="footer-link" style={{ display: 'block', color: 'var(--fg-2)', textDecoration: 'none', fontSize: '14px', marginBottom: '12px', transition: 'color .2s' }}>{label}</a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontFamily: 'var(--font-tech)', fontSize: '11px', letterSpacing: '.2em', color: 'var(--gold)', marginBottom: '18px' }}>CONTACT</div>
            <a href="tel:0532629735" style={{ display: 'block', color: '#fff', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '20px', marginBottom: '14px' }}>05 32 62 97 35</a>
            <p style={{ color: 'var(--fg-2)', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>www.airsoftech.fr<br />Mar – Sam · 10h-12h / 14h-19h</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', paddingTop: '24px', fontFamily: 'var(--font-tech)', fontSize: '11px', letterSpacing: '.08em', color: 'var(--fg-3)' }}>
          <span>© 2026 AIRSOFTECH — TOUS DROITS RÉSERVÉS</span>
          <span style={{ display: 'flex', gap: '24px' }}>
            <a href="#" style={{ color: 'var(--fg-3)', textDecoration: 'none' }}>Mentions légales</a>
            <a href="#" style={{ color: 'var(--fg-3)', textDecoration: 'none' }}>CGV</a>
            <a href="#" style={{ color: 'var(--fg-3)', textDecoration: 'none' }}>Confidentialité</a>
          </span>
          <span>VENTE INTERDITE AUX MINEURS · ART. L.2339-3</span>
        </div>
      </div>
    </footer>
  )
}
