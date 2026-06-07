import { motion } from 'framer-motion';

const features = [
  { icon: '⚡', title: 'Max Intensity', desc: 'Every flavor engineered to hit hard. No mild snacks here.' },
  { icon: '🎨', title: '6 Unique Worlds', desc: 'Each variant tells its own story through color, chaos and crunch.' },
  { icon: '🌍', title: 'Premium Ingredients', desc: 'Sourced from the darkest corners of the flavor universe.' },
  { icon: '🔥', title: 'Limited Edition', desc: 'Some flavors vanish. Grab them before the monster does.' },
];

export default function Features() {
  return (
    <section style={{
      padding: '120px 40px',
      background: 'linear-gradient(to bottom, #080808, #0d0d0d)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '400px',
        background: 'radial-gradient(ellipse, rgba(255,0,128,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <p style={{
            fontFamily: "'Bebas Neue', cursive",
            fontSize: '13px',
            letterSpacing: '0.35em',
            color: '#FF0080',
            marginBottom: '12px',
          }}>WHY MONSTER SNACKS</p>
          <h2 style={{
            fontFamily: "'Bebas Neue', cursive",
            fontSize: 'clamp(40px, 5vw, 72px)',
            color: '#fff',
            lineHeight: 1,
          }}>BORN IN THE DARK</h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '32px',
        }}>
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              style={{
                padding: '40px 32px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '4px',
                textAlign: 'left',
                cursor: 'default',
                transition: 'border-color 0.3s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,0,128,0.3)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'}
            >
              <div style={{ fontSize: '36px', marginBottom: '24px' }}>{f.icon}</div>
              <h3 style={{
                fontFamily: "'Bebas Neue', cursive",
                fontSize: '26px',
                letterSpacing: '0.04em',
                color: '#fff',
                marginBottom: '12px',
              }}>{f.title}</h3>
              <p style={{
                fontSize: '14px',
                color: 'rgba(255,255,255,0.5)',
                lineHeight: 1.7,
              }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Marquee strip */}
        <div style={{
          marginTop: '100px',
          overflow: 'hidden',
          borderTop: '1px solid rgba(255,255,255,0.07)',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          padding: '20px 0',
        }}>
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{
              display: 'flex',
              gap: '48px',
              whiteSpace: 'nowrap',
              width: 'max-content',
            }}
          >
            {[...Array(8)].map((_, i) => (
              <span key={i} style={{
                fontFamily: "'Bebas Neue', cursive",
                fontSize: '18px',
                letterSpacing: '0.2em',
                color: i % 2 === 0 ? 'rgba(255,255,255,0.15)' : '#FF0080',
              }}>
                MONSTER SNACKS™ &nbsp;·&nbsp; PREMIUM MIX &nbsp;·&nbsp; SIX FLAVORS &nbsp;·&nbsp; MAXIMUM CHAOS
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
