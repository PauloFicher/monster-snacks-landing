import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '0 40px',
        height: '70px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(8,8,8,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,0,128,0.15)' : '1px solid transparent',
        transition: 'background 0.4s, border 0.4s, backdrop-filter 0.4s',
      }}
    >
      <span style={{
        fontFamily: "'Bebas Neue', cursive",
        fontSize: '28px',
        letterSpacing: '0.1em',
        color: '#fff',
      }}>
        MONSTER<span style={{ color: '#FF0080' }}>SNACKS</span>
        <sup style={{ fontSize: '12px', color: '#888', verticalAlign: 'super', fontFamily: 'Inter, sans-serif' }}>™</sup>
      </span>

      <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
        {['Products', 'Flavors', 'About', 'Store'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              fontSize: '13px',
              fontWeight: 500,
              letterSpacing: '0.08em',
              color: '#aaa',
              textTransform: 'uppercase',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.target.style.color = '#FF0080'}
            onMouseLeave={e => e.target.style.color = '#aaa'}
          >
            {item}
          </a>
        ))}
        <button
          style={{
            background: '#FF0080',
            color: '#fff',
            fontFamily: "'Bebas Neue', cursive",
            fontSize: '15px',
            letterSpacing: '0.1em',
            padding: '8px 24px',
            borderRadius: '2px',
            transition: 'background 0.2s, transform 0.1s',
          }}
          onMouseEnter={e => { e.target.style.background = '#ff1a90'; e.target.style.transform = 'scale(1.04)'; }}
          onMouseLeave={e => { e.target.style.background = '#FF0080'; e.target.style.transform = 'scale(1)'; }}
        >
          BUY NOW
        </button>
      </div>
    </motion.nav>
  );
}
