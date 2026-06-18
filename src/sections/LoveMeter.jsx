import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ParticleField from '../components/ParticleField';
import { seededRange } from '../utils/deterministic';

const stages = [
  { value: '1%', duration: 800 },
  { value: '10%', duration: 600 },
  { value: '50%', duration: 600 },
  { value: '100%', duration: 500 },
  { value: '9999%', duration: 400 },
  { value: '∞%', duration: 600 },
  { value: 'ERROR', duration: 0 },
];

const explosionParticles = Array.from({ length: 20 }, (_, i) => {
  const angle = (i / 20) * Math.PI * 2;
  return {
    id: i,
    x: Math.cos(angle) * (100 + (i % 4) * 20),
    y: Math.sin(angle) * (100 + (i % 4) * 20),
  };
});

const bubbles = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: seededRange(i + 1, 20, 80),
  rise: -(280 + i * 12),
}));

export default function LoveMeter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-200px' });
  const [stage, setStage] = useState(-1);
  const [broken, setBroken] = useState(false);
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    if (!isInView) return;

    let current = 0;
    const advance = () => {
      setStage(current);
      if (current === stages.length - 1) {
        setBroken(true);
        setTimeout(() => setShowError(true), 800);
        return;
      }

      current += 1;
      setTimeout(advance, stages[current - 1].duration);
    };

    const start = setTimeout(advance, 500);
    return () => clearTimeout(start);
  }, [isInView]);

  const fillPercent = stage < 0 ? 0 : stage === 0 ? 5 : stage === 1 ? 15 : stage === 2 ? 50 : stage >= 3 ? 100 : 0;

  return (
    <section
      ref={ref}
      id="love-meter"
      className="relative min-h-screen overflow-hidden py-20 flex flex-col items-center justify-center"
      style={{ background: 'radial-gradient(ellipse at top, #2d0a1c 0%, #0a0015 60%)' }}
    >
      <ParticleField color="#e84057" count={25} speed={0.3} />

      <motion.div
        className="relative z-10 mb-12 px-4 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-white/40">
          ✦ Scientific Measurement ✦
        </span>
        <h2
          className="mt-3 text-3xl md:text-5xl font-[family-name:var(--font-display)] font-bold"
          style={{ background: 'linear-gradient(135deg, #e84057, #ff6b9d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          The Love Meter
        </h2>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          className="relative h-72 w-20 overflow-hidden rounded-full md:h-96 md:w-28"
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '2px solid rgba(255,255,255,0.1)',
            boxShadow: '0 0 40px rgba(232,64,87,0.2), inset 0 0 30px rgba(0,0,0,0.5)',
          }}
          animate={broken ? { x: [0, -5, 5, -3, 3, 0], rotate: [0, -2, 2, -1, 1, 0] } : {}}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="absolute bottom-0 left-0 right-0 rounded-full"
            style={{
              background: 'linear-gradient(180deg, #ff6b9d, #e84057, #c2185b)',
              boxShadow: '0 -10px 30px rgba(255,107,157,0.5)',
            }}
            animate={{ height: `${fillPercent}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />

          {broken && (
            <>
              <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  background: `
                    linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 30.5%, transparent 31%),
                    linear-gradient(-30deg, transparent 45%, rgba(255,255,255,0.3) 45.5%, transparent 46%),
                    linear-gradient(60deg, transparent 60%, rgba(255,255,255,0.3) 60.5%, transparent 61%)
                  `,
                }}
              />
              {explosionParticles.map((particle) => (
                <motion.div
                  key={particle.id}
                  className="absolute h-2 w-2 rounded-full"
                  style={{
                    background: ['#ff6b9d', '#e84057', '#ffd700'][particle.id % 3],
                    left: '50%',
                    top: '30%',
                  }}
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{
                    x: particle.x,
                    y: particle.y,
                    opacity: 0,
                    scale: 0,
                  }}
                  transition={{ duration: 1.5, delay: particle.id * 0.03 }}
                />
              ))}
            </>
          )}

          {stage >= 3 &&
            !broken &&
            bubbles.map((bubble, i) => (
              <motion.div
                key={bubble.id}
                className="absolute h-2 w-2 rounded-full bg-white/20"
                style={{ left: `${bubble.left}%` }}
                animate={{
                  y: [0, bubble.rise],
                  opacity: [0.5, 0],
                  scale: [1, 0.5],
                }}
                transition={{ duration: 2 + i * 0.1, delay: i * 0.3, repeat: Infinity }}
              />
            ))}
        </motion.div>

        <motion.div
          className="mt-8 text-center"
          key={stage}
          initial={{ scale: 1.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 10 }}
        >
          {!showError ? (
            <span
              className="text-5xl md:text-7xl font-[family-name:var(--font-display)] font-bold text-glow"
              style={{ color: stage >= 5 ? '#ffd700' : '#ff6b9d' }}
            >
              {stage >= 0 ? stages[Math.min(stage, stages.length - 1)].value : '0%'}
            </span>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-pink max-w-sm rounded-2xl p-6 md:p-8"
              style={{ boxShadow: '0 0 60px rgba(232,64,87,0.3)' }}
            >
              <motion.div
                className="mb-3 text-2xl font-[family-name:var(--font-display)] font-bold text-red-400 md:text-3xl"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 0.5, repeat: 3 }}
              >
                ⚠️ SYSTEM ERROR
              </motion.div>
              <p className="text-lg font-[family-name:var(--font-elegant)] text-white/70">
                Amount of love for Shreeya
                <br />
                <span className="font-bold text-pink-400">exceeds all measurable limits.</span>
              </p>
              <p className="mt-3 text-sm text-white/40 font-mono">Error Code: LOVE_OVERFLOW_69</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
