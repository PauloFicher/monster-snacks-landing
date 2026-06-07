import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.07)',
      padding: '60px 40px 40px',
      background: '#080808',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: '48px',
          marginBottom: '60px',
        }}>
          <div>
            <p style={{
              fontFamily: "'Bebas Neue', cursive",
              fontSize: '32px',
              letterSpacing: '0.06em',
              marginBottom: '16px',
            }}>
              MONSTER<span style={{ color: '#FF0080' }}>SNACKS</span>
              <sup style={{ fontSize: '11px', color: '#555', fontFamily: 'Inter, sans-serif' }}>™</sup>
            </p>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.8, maxWidth: '280px' }}>
              Premium snack collection for those who dare to taste beyond the ordinary. Six flavors. Infinite chaos.
            </p>
          </div>

          {[
            { title: 'Products', links: ['Electric Blue', 'Yellow Volt', 'Dark Slime', 'Neon Void', 'Toxic Swamp', 'Yellow Gore'] },
            { title: 'Company', links: ['About', 'Story', 'Careers', 'Press'] },
            { title: 'Support', links: ['FAQ', 'Shipping', 'Returns', 'Contact'] },
          ].map(col => (
            <div key={col.title}>
              <p style={{
                fontFamily: "'Bebas Neue', cursive",
                fontSize: '16px',
                letterSpacing: '0.15em',
                color: '#fff',
                marginBottom: '20px',
              }}>{col.title}</p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {col.links.map(l => (
                  <li key={l}>
                    <a
                      href="#"
                      style={{
                        fontSize: '13px',
                        color: 'rgba(255,255,255,0.35)',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={e => e.target.style.color = '#FF0080'}
                      onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}
                    >{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.07)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.2)' }}>
            © 2024 Monster Snacks™. All rights reserved.
          </p>
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.2)' }}>
            Snack Responsibly.
          </p>
        </div>
      </div>
    </footer>
  );
}
