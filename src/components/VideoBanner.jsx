import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { videos } from '../data/products';

const CYCLE_INTERVAL = 7000;
const useIsMobile = () => {
  const [mobile, setMobile] = useState(() => window.innerWidth < 768);
  useEffect(() => {
    const handler = () => setMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return mobile;
};

// ─── Desktop intro phases ───────────────────────────────────────────────────
// gate     → black screen, click-to-enter (browser requires interaction for audio)
// playing  → desktop.mp4 plays full-sound
// content  → video finished, hero text appears
// replay   → "watch video" pressed — video replays with sound, text hidden

export default function VideoBanner() {
  const isMobile = useIsMobile();

  // Desktop state
  const [phase, setPhase] = useState('gate'); // gate | playing | content | replay
  const desktopRef = useRef(null);

  // Mobile state
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const videoRefs = useRef([]);

  // ── Mobile cycle ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isMobile) return;
    const timer = setInterval(() => {
      setTransitioning(true);
      setTimeout(() => {
        setCurrent(prev => (prev + 1) % videos.length);
        setTransitioning(false);
      }, 600);
    }, CYCLE_INTERVAL);
    return () => clearInterval(timer);
  }, [isMobile]);

  useEffect(() => {
    if (!isMobile) return;
    const vid = videoRefs.current[current];
    if (vid) { vid.currentTime = 0; vid.play().catch(() => {}); }
  }, [current, isMobile]);

  // ── Desktop handlers ──────────────────────────────────────────────────────
  const startVideo = useCallback(() => {
    const vid = desktopRef.current;
    if (!vid) return;
    vid.muted = false;
    vid.currentTime = 0;
    vid.play().catch(() => { vid.muted = true; vid.play().catch(() => {}); });
    setPhase('playing');
  }, []);

  const handleVideoEnd = useCallback(() => {
    setPhase('content');
  }, []);

  const handleWatchVideo = useCallback(() => {
    setPhase('replay');
    const vid = desktopRef.current;
    if (!vid) return;
    vid.muted = false;
    vid.currentTime = 0;
    vid.play().catch(() => {});
  }, []);

  const handleReplayEnd = useCallback(() => {
    setPhase('content');
  }, []);

  // ── Render mobile ──────────────────────────────────────────────────────────
  if (isMobile) {
    return (
      <section id="home" style={{ position: 'relative', height: '100svh', overflow: 'hidden' }}>
        {videos.map((src, i) => (
          <video
            key={src}
            ref={el => videoRefs.current[i] = el}
            src={src}
            muted
            loop
            playsInline
            autoPlay={i === 0}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
              opacity: i === current ? (transitioning ? 0 : 1) : 0,
              transition: 'opacity 0.8s ease',
              zIndex: i === current ? 1 : 0,
            }}
          />
        ))}
        <GradientOverlays />
        <HeroContent phase="content" onWatchVideo={null} />
        <VideoDots current={current} total={videos.length} setCurrent={setCurrent} />
        <ScrollIndicator />
      </section>
    );
  }

  // ── Render desktop ─────────────────────────────────────────────────────────
  return (
    <section id="home" style={{ position: 'relative', height: '100svh', overflow: 'hidden', background: '#000' }}>

      {/* Desktop video — always mounted, hidden during gate */}
      <video
        ref={desktopRef}
        src="/media/desktop.mp4"
        playsInline
        onEnded={phase === 'replay' ? handleReplayEnd : handleVideoEnd}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: phase === 'gate' ? 0 : 1,
          transition: 'opacity 0.6s ease',
          zIndex: 1,
        }}
      />

      {/* Dark overlay — lighter while content is showing so text pops */}
      <AnimatePresence>
        {(phase === 'content') && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 2,
              background: 'linear-gradient(to bottom, rgba(8,8,8,0.5) 0%, transparent 35%, transparent 55%, rgba(8,8,8,0.95) 100%)',
              pointerEvents: 'none',
            }}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {(phase === 'content') && (
          <motion.div
            key="overlay2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 2,
              background: 'linear-gradient(to right, rgba(8,8,8,0.65) 0%, transparent 60%)',
              pointerEvents: 'none',
            }}
          />
        )}
      </AnimatePresence>

      {/* ── GATE: click to enter ─────────────────────────────────────────── */}
      <AnimatePresence>
        {phase === 'gate' && (
          <motion.div
            key="gate"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 10,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#000',
              cursor: 'pointer',
            }}
            onClick={startVideo}
          >
            {/* Logo */}
            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              style={{
                fontFamily: "'Bebas Neue', cursive",
                fontSize: 'clamp(28px, 3vw, 44px)',
                letterSpacing: '0.12em',
                color: '#fff',
                marginBottom: '60px',
              }}
            >
              MONSTER<span style={{ color: '#FF0080' }}>SNACKS</span>
              <sup style={{ fontSize: '11px', color: '#555', fontFamily: 'Inter, sans-serif' }}>™</sup>
            </motion.p>

            {/* Play button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5, type: 'spring', stiffness: 180 }}
              whileHover={{ scale: 1.1 }}
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                border: '2px solid rgba(255,0,128,0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '28px',
                position: 'relative',
              }}
            >
              {/* Pulse ring */}
              <motion.div
                animate={{ scale: [1, 1.5], opacity: [0.4, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  border: '2px solid #FF0080',
                }}
              />
              {/* Triangle */}
              <div style={{
                width: 0,
                height: 0,
                borderTop: '18px solid transparent',
                borderBottom: '18px solid transparent',
                borderLeft: '30px solid #FF0080',
                marginLeft: '6px',
              }} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              style={{
                fontFamily: "'Bebas Neue', cursive",
                fontSize: '14px',
                letterSpacing: '0.35em',
                color: 'rgba(255,255,255,0.4)',
                textTransform: 'uppercase',
              }}
            >
              Click anywhere to enter
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── PLAYING: subtle skip ─────────────────────────────────────────── */}
      <AnimatePresence>
        {phase === 'playing' && (
          <motion.button
            key="skip"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 2, duration: 0.5 }}
            onClick={handleVideoEnd}
            style={{
              position: 'absolute',
              bottom: '40px',
              right: '48px',
              zIndex: 10,
              background: 'rgba(0,0,0,0.5)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'rgba(255,255,255,0.5)',
              fontFamily: 'Inter, sans-serif',
              fontSize: '12px',
              letterSpacing: '0.12em',
              padding: '8px 20px',
              borderRadius: '2px',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
              textTransform: 'uppercase',
            }}
          >
            Skip ›
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── CONTENT: hero text ───────────────────────────────────────────── */}
      <AnimatePresence>
        {phase === 'content' && (
          <HeroContent key="hero-content" phase={phase} onWatchVideo={handleWatchVideo} />
        )}
      </AnimatePresence>

      <ScrollIndicator show={phase === 'content'} />
    </section>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function GradientOverlays() {
  return (
    <>
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        background: 'linear-gradient(to bottom, rgba(8,8,8,0.4) 0%, transparent 30%, transparent 60%, rgba(8,8,8,0.95) 100%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        background: 'linear-gradient(to right, rgba(8,8,8,0.6) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />
    </>
  );
}

function HeroContent({ phase, onWatchVideo }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.75, ease: 'easeOut' }}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 5,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingLeft: '8vw',
        paddingBottom: '4vh',
      }}
    >
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        style={{
          fontFamily: "'Bebas Neue', cursive",
          fontSize: 'clamp(12px, 1.2vw, 16px)',
          letterSpacing: '0.3em',
          color: '#FF0080',
          marginBottom: '16px',
          textTransform: 'uppercase',
        }}
      >
        ★ Premium Snack Collection ★
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        style={{
          fontFamily: "'Bebas Neue', cursive",
          fontSize: 'clamp(72px, 10vw, 148px)',
          lineHeight: '0.9',
          color: '#fff',
          textShadow: '0 0 80px rgba(255,0,128,0.3)',
          marginBottom: '24px',
        }}
      >
        MONSTER<br />
        <span style={{ color: '#FF0080', textShadow: '0 0 40px rgba(255,0,128,0.8)' }}>SNACKS</span>
        <sup style={{
          fontSize: '0.2em',
          fontFamily: 'Inter, sans-serif',
          color: '#888',
          verticalAlign: 'super',
        }}>™</sup>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.55 }}
        style={{
          fontSize: 'clamp(14px, 1.4vw, 18px)',
          color: 'rgba(255,255,255,0.7)',
          maxWidth: '400px',
          lineHeight: '1.6',
          marginBottom: '44px',
          fontWeight: 400,
        }}
      >
        Six dimensions of chaos. Each flavor is a portal to a world where snacking becomes an experience.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}
      >
        <motion.button
          whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(255,0,128,0.5)' }}
          whileTap={{ scale: 0.97 }}
          style={{
            background: '#FF0080',
            color: '#fff',
            fontFamily: "'Bebas Neue', cursive",
            fontSize: '18px',
            letterSpacing: '0.12em',
            padding: '16px 48px',
            borderRadius: '2px',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          SHOP NOW
        </motion.button>

        {/* Watch video button — only on desktop */}
        {onWatchVideo && (
          <motion.button
            whileHover={{
              scale: 1.04,
              borderColor: '#FF0080',
              color: '#FF0080',
            }}
            whileTap={{ scale: 0.97 }}
            onClick={onWatchVideo}
            style={{
              background: 'transparent',
              color: 'rgba(255,255,255,0.65)',
              fontFamily: "'Bebas Neue', cursive",
              fontSize: '18px',
              letterSpacing: '0.12em',
              padding: '16px 48px',
              borderRadius: '2px',
              border: '1.5px solid rgba(255,255,255,0.25)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              transition: 'border-color 0.2s, color 0.2s',
            }}
          >
            <span style={{
              width: 0,
              height: 0,
              borderTop: '7px solid transparent',
              borderBottom: '7px solid transparent',
              borderLeft: '12px solid currentColor',
              display: 'inline-block',
            }} />
            WATCH VIDEO
          </motion.button>
        )}
      </motion.div>
    </motion.div>
  );
}

function VideoDots({ current, total, setCurrent }) {
  return (
    <div style={{
      position: 'absolute',
      bottom: '40px',
      right: '48px',
      zIndex: 4,
      display: 'flex',
      gap: '8px',
      alignItems: 'center',
    }}>
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => setCurrent(i)}
          style={{
            width: i === current ? '28px' : '8px',
            height: '4px',
            borderRadius: '2px',
            background: i === current ? '#FF0080' : 'rgba(255,255,255,0.3)',
            transition: 'all 0.4s ease',
            cursor: 'pointer',
            padding: 0,
            border: 'none',
          }}
        />
      ))}
    </div>
  );
}

function ScrollIndicator({ show = true }) {
  if (!show) return null;
  return (
    <motion.div
      animate={{ y: [0, 8, 0] }}
      transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
      style={{
        position: 'absolute',
        bottom: '44px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 4,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '6px',
      }}
    >
      <div style={{
        width: '1px',
        height: '48px',
        background: 'linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)',
      }} />
      <p style={{
        fontSize: '10px',
        letterSpacing: '0.2em',
        color: 'rgba(255,255,255,0.4)',
        textTransform: 'uppercase',
        fontFamily: 'Inter, sans-serif',
        writingMode: 'vertical-rl',
        transform: 'rotate(180deg)',
      }}>Scroll</p>
    </motion.div>
  );
}
