import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { seededRange, seededSign } from '../utils/deterministic';

function Star({ x, y, size, delay }) {
  return (
    <motion.div
      className="absolute rounded-full bg-white"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0.3, 1, 0.5] }}
      transition={{ duration: 3 + (size % 4), repeat: Infinity, delay }}
    />
  );
}

function ShootingStar({ delay }) {
  const startX = seededRange(delay + 1, 10, 90);
  const startY = seededRange(delay + 2, 0, 40);
  const repeatDelay = seededRange(delay + 3, 8, 18);

  return (
    <motion.div
      className="absolute w-1 h-1 bg-white rounded-full"
      style={{ left: `${startX}%`, top: `${startY}%` }}
      initial={{ opacity: 0, x: 0, y: 0 }}
      animate={{
        opacity: [0, 1, 1, 0],
        x: [0, 200, 300],
        y: [0, 100, 150],
      }}
      transition={{ duration: 1.5, delay, repeat: Infinity, repeatDelay }}
    >
      <div className="absolute right-0 top-1/2 h-px w-20 -translate-y-1/2 bg-gradient-to-l from-white to-transparent" />
    </motion.div>
  );
}

function FloatingHeart({ delay }) {
  const x = seededRange(delay + 4, 0, 100);
  const fontSize = seededRange(delay + 5, 10, 26);
  const drift = seededRange(delay + 6, 50, 100) * seededSign(delay + 7);
  const rotation = seededRange(delay + 8, 0, 360);
  const duration = seededRange(delay + 9, 8, 14);

  return (
    <motion.div
      className="absolute text-pink-400/40"
      style={{ left: `${x}%`, bottom: '-5%', fontSize: `${fontSize}px` }}
      animate={{
        y: [0, -window.innerHeight * 1.2],
        x: [0, drift],
        opacity: [0, 0.6, 0.6, 0],
        rotate: [0, rotation],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeOut' }}
    >
      ♥
    </motion.div>
  );
}

const stars = Array.from({ length: 200 }, (_, i) => ({
  id: i,
  x: seededRange(i * 4 + 1, 0, 100),
  y: seededRange(i * 4 + 2, 0, 100),
  size: seededRange(i * 4 + 3, 1, 4),
  delay: seededRange(i * 4 + 4, 0, 3),
}));

export default function LoadingScreen({ onComplete }) {
  const [phase, setPhase] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 1500),
      setTimeout(() => setPhase(2), 4500),
      setTimeout(() => setPhase(3), 7500),
      setTimeout(() => setPhase(4), 10500),
      setTimeout(() => {
        setVisible(false);
        setTimeout(() => onComplete(), 1000);
      }, 15000),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const texts = [
    '',
    'Some girls celebrate birthdays.',
    'But today...',
    'We celebrate a whole universe.',
    'HAPPY BIRTHDAY SHREEYA',
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9000] flex items-center justify-center overflow-hidden"
          style={{ background: 'radial-gradient(ellipse at center, #0a0020 0%, #000008 70%, #000 100%)' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          {stars.map((s) => (
            <Star key={s.id} {...s} />
          ))}

          {[0, 3, 7, 12, 16].map((d, i) => (
            <ShootingStar key={i} delay={d} />
          ))}

          {Array.from({ length: 15 }, (_, i) => (
            <FloatingHeart key={i} delay={i * 0.8} />
          ))}

          <div className="relative z-10 px-8 text-center">
            <AnimatePresence mode="wait">
              {phase >= 1 && phase <= 3 && (
                <motion.p
                  key={`text-${phase}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="text-2xl md:text-4xl font-[family-name:var(--font-elegant)] tracking-wide text-white/90"
                >
                  {texts[phase]}
                </motion.p>
              )}

              {phase === 4 && (
                <motion.div
                  key="final"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  {Array.from({ length: 40 }, (_, i) => (
                    <motion.div
                      key={i}
                      className="absolute h-2 w-2 rounded-full"
                      style={{
                        background: ['#ff6b9d', '#ffd700', '#b76e79', '#ff9ec6', '#e84057'][i % 5],
                        left: '50%',
                        top: '50%',
                      }}
                      initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                      animate={{
                        x: Math.cos((i / 40) * Math.PI * 2) * (150 + (i % 5) * 40),
                        y: Math.sin((i / 40) * Math.PI * 2) * (150 + (i % 5) * 40),
                        opacity: 0,
                        scale: 0,
                      }}
                      transition={{ duration: 2, delay: 0.1, ease: 'easeOut' }}
                    />
                  ))}

                  <motion.span
                    className="mb-4 block text-sm uppercase tracking-[0.3em] text-rose-gold-light md:text-lg"
                    style={{ color: '#d4a5a5' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    ✨ Happy Birthday ✨
                  </motion.span>

                  <motion.h1
                    className="text-5xl font-bold font-[family-name:var(--font-display)] text-glow md:text-8xl lg:text-9xl"
                    style={{
                      background: 'linear-gradient(135deg, #ff6b9d, #ffd700, #ff6b9d, #b76e79)',
                      backgroundSize: '300% 300%',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      animation: 'shimmer 3s ease-in-out infinite',
                    }}
                    initial={{ opacity: 0, letterSpacing: '0.5em' }}
                    animate={{ opacity: 1, letterSpacing: '0.15em' }}
                    transition={{ duration: 2, delay: 0.3 }}
                  >
                    SHREEYA
                  </motion.h1>

                  <motion.div
                    className="mt-6 text-lg font-[family-name:var(--font-elegant)] text-white/60 md:text-xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                  >
                    Your universe awaits 👑
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/5 blur-[100px]" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
