import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';

const slideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? '60%' : '-60%',
    opacity: 0,
    scale: 0.85,
    rotateY: dir > 0 ? 12 : -12,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotateY: 0,
  },
  exit: (dir) => ({
    x: dir > 0 ? '-60%' : '60%',
    opacity: 0,
    scale: 0.85,
    rotateY: dir > 0 ? -12 : 12,
  }),
};

const transition = {
  duration: 0.55,
  ease: [0.25, 0.1, 0.25, 1],
};

export default function ProductCarousel() {
  const [[index, dir], setIndex] = useState([0, 0]);

  const go = useCallback((newDir) => {
    setIndex(([cur]) => {
      const next = (cur + newDir + products.length) % products.length;
      return [next, newDir];
    });
  }, []);

  const goTo = useCallback((i) => {
    setIndex(([cur]) => [i, i > cur ? 1 : -1]);
  }, []);

  const product = products[index];

  return (
    <section id="products" style={{
      minHeight: '100svh',
      padding: '80px 0 60px',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {/* Dynamic background glow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={product.id + '-bg'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse 70% 60% at 50% 50%, ${product.glow} 0%, transparent 70%)`,
            zIndex: 0,
          }}
        />
      </AnimatePresence>

      {/* Noise texture overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
        opacity: 0.4,
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: '1200px', padding: '0 40px' }}>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <p style={{
            fontFamily: "'Bebas Neue', cursive",
            fontSize: '13px',
            letterSpacing: '0.35em',
            color: '#FF0080',
            marginBottom: '12px',
          }}>CHOOSE YOUR MONSTER</p>
          <h2 style={{
            fontFamily: "'Bebas Neue', cursive",
            fontSize: 'clamp(48px, 6vw, 80px)',
            color: '#fff',
            lineHeight: 1,
          }}>FLAVOR COLLECTION</h2>
        </motion.div>

        {/* Main carousel area */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'center',
          minHeight: '520px',
        }}>

          {/* Product image */}
          <div style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            perspective: '1200px',
          }}>
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={product.id}
                custom={dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={transition}
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '420px',
                }}
              >
                {/* Glow shadow under image */}
                <div style={{
                  position: 'absolute',
                  bottom: '-20px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '60%',
                  height: '60px',
                  background: product.glow,
                  filter: 'blur(40px)',
                  borderRadius: '50%',
                  zIndex: 0,
                }} />
                <motion.img
                  src={product.img}
                  alt={product.name}
                  style={{
                    width: '100%',
                    display: 'block',
                    position: 'relative',
                    zIndex: 1,
                    filter: `drop-shadow(0 20px 60px ${product.glow})`,
                  }}
                  whileHover={{ scale: 1.04, y: -8 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Product info */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={product.id + '-info'}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <p style={{
                  fontSize: '12px',
                  letterSpacing: '0.3em',
                  color: product.color,
                  textTransform: 'uppercase',
                  marginBottom: '16px',
                  fontWeight: 600,
                }}>
                  Variant {String(index + 1).padStart(2, '0')} / {String(products.length).padStart(2, '0')}
                </p>

                <h3 style={{
                  fontFamily: "'Bebas Neue', cursive",
                  fontSize: 'clamp(56px, 5.5vw, 88px)',
                  lineHeight: 0.95,
                  color: '#fff',
                  marginBottom: '8px',
                  textShadow: `0 0 40px ${product.glow}`,
                }}>
                  {product.name}
                </h3>

                <p style={{
                  fontFamily: "'Bebas Neue', cursive",
                  fontSize: '20px',
                  letterSpacing: '0.06em',
                  color: product.accent,
                  marginBottom: '24px',
                }}>
                  {product.tagline.toUpperCase()}
                </p>

                <p style={{
                  fontSize: '15px',
                  color: 'rgba(255,255,255,0.55)',
                  marginBottom: '8px',
                  fontWeight: 500,
                }}>
                  Flavor Profile
                </p>
                <p style={{
                  fontSize: '20px',
                  color: 'rgba(255,255,255,0.9)',
                  marginBottom: '48px',
                  fontWeight: 500,
                  lineHeight: 1.4,
                }}>
                  {product.flavor}
                </p>

                <div style={{ display: 'flex', gap: '16px', marginBottom: '56px' }}>
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      background: product.color,
                      color: '#000',
                      fontFamily: "'Bebas Neue', cursive",
                      fontSize: '17px',
                      letterSpacing: '0.1em',
                      padding: '14px 44px',
                      borderRadius: '2px',
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: `0 0 24px ${product.glow}`,
                    }}
                  >
                    ADD TO CART
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.04, borderColor: product.color, color: product.color }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      background: 'transparent',
                      color: 'rgba(255,255,255,0.6)',
                      fontFamily: "'Bebas Neue', cursive",
                      fontSize: '17px',
                      letterSpacing: '0.1em',
                      padding: '14px 44px',
                      borderRadius: '2px',
                      border: '1.5px solid rgba(255,255,255,0.2)',
                      cursor: 'pointer',
                      transition: 'border-color 0.2s, color 0.2s',
                    }}
                  >
                    DETAILS
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation arrows */}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <motion.button
                whileHover={{ scale: 1.1, background: 'rgba(255,255,255,0.12)' }}
                whileTap={{ scale: 0.93 }}
                onClick={() => go(-1)}
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  border: '1.5px solid rgba(255,255,255,0.2)',
                  background: 'rgba(255,255,255,0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#fff',
                  fontSize: '18px',
                  transition: 'background 0.2s',
                }}
              >
                ←
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1, background: `rgba(${product.color.slice(1).match(/.{2}/g).map(h => parseInt(h,16)).join(',')}, 0.3)` }}
                whileTap={{ scale: 0.93 }}
                onClick={() => go(1)}
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  border: `1.5px solid ${product.color}`,
                  background: 'rgba(255,255,255,0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: product.color,
                  fontSize: '18px',
                  transition: 'background 0.2s',
                }}
              >
                →
              </motion.button>

              <div style={{
                marginLeft: '16px',
                display: 'flex',
                gap: '8px',
                alignItems: 'center',
              }}>
                {products.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    style={{
                      width: i === index ? '32px' : '8px',
                      height: '4px',
                      borderRadius: '2px',
                      background: i === index ? product.color : 'rgba(255,255,255,0.2)',
                      transition: 'all 0.35s ease',
                      cursor: 'pointer',
                      padding: 0,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Thumbnail strip */}
        <div style={{
          display: 'flex',
          gap: '16px',
          justifyContent: 'center',
          marginTop: '64px',
          flexWrap: 'wrap',
        }}>
          {products.map((p, i) => (
            <motion.button
              key={p.id}
              onClick={() => goTo(i)}
              whileHover={{ scale: 1.08, y: -4 }}
              whileTap={{ scale: 0.95 }}
              style={{
                width: '80px',
                height: '96px',
                borderRadius: '8px',
                overflow: 'hidden',
                border: i === index
                  ? `2px solid ${p.color}`
                  : '2px solid rgba(255,255,255,0.08)',
                background: 'rgba(255,255,255,0.04)',
                cursor: 'pointer',
                padding: 0,
                transition: 'border-color 0.3s',
                boxShadow: i === index ? `0 0 20px ${p.glow}` : 'none',
              }}
            >
              <img
                src={p.img}
                alt={p.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
