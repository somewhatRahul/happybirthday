import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ParticleField from '../components/ParticleField';

const confetti = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  left: `${(i * 13) % 100}%`,
  x: (i % 2 === 0 ? 1 : -1) * (40 + (i % 5) * 20),
  duration: 3 + (i % 3) * 0.6,
  delay: (i % 10) * 0.15,
  color: ['#ff6b9d', '#ffd700', '#b76e79', '#e84057', '#9c27b0', '#00bcd4'][i % 6],
}));

export default function BirthdayCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isZero, setIsZero] = useState(false);

  useEffect(() => {
    const target = new Date('2026-06-19T00:00:00+05:30').getTime();

    const update = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setIsZero(true);
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section
      id="countdown"
      className="relative min-h-screen overflow-hidden py-20 flex flex-col items-center justify-center"
      style={{ background: 'radial-gradient(ellipse at center, #2d0a1c 0%, #0a0015 60%)' }}
    >
      <ParticleField color={isZero ? '#ffd700' : '#ff6b9d'} count={isZero ? 80 : 30} speed={isZero ? 1 : 0.3} />

      <motion.div
        className="relative z-10 mb-16 px-4 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-white/40">
          ✦ The Magic Moment ✦
        </span>
        <h2
          className="mt-3 text-3xl md:text-5xl font-[family-name:var(--font-display)] font-bold"
          style={{ background: 'linear-gradient(135deg, #ff6b9d, #ffd700)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          {isZero ? '🎉 Happy Birthday! 🎉' : 'Countdown to Magic'}
        </h2>
      </motion.div>

      {!isZero ? (
        <div className="relative z-10 flex gap-4 px-4 md:gap-8">
          {units.map((u, i) => (
            <motion.div
              key={u.label}
              className="text-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <motion.div
                className="glass flex h-24 w-20 items-center justify-center rounded-2xl md:h-36 md:w-32"
                style={{ boxShadow: '0 0 30px rgba(255,107,157,0.15)' }}
                animate={{ boxShadow: ['0 0 30px rgba(255,107,157,0.15)', '0 0 50px rgba(255,107,157,0.3)', '0 0 30px rgba(255,107,157,0.15)'] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <motion.span
                  key={u.value}
                  className="text-3xl font-[family-name:var(--font-display)] font-bold text-glow md:text-6xl"
                  style={{ color: '#ff6b9d' }}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ type: 'spring' }}
                >
                  {String(u.value).padStart(2, '0')}
                </motion.span>
              </motion.div>
              <span className="mt-3 block text-xs uppercase tracking-widest text-white/40 md:text-sm">
                {u.label}
              </span>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          className="relative z-10 text-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 10 }}
        >
          <motion.div
            className="mb-8 text-8xl md:text-[12rem]"
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🎂
          </motion.div>
          <h3 className="text-3xl font-[family-name:var(--font-display)] font-bold text-glow md:text-5xl" style={{ color: '#ffd700' }}>
            It&apos;s Her Day! 👑
          </h3>
          <p className="mt-4 text-xl font-[family-name:var(--font-elegant)] text-white/60">
            The princess has arrived. Let the celebrations begin!
          </p>

          {confetti.map((piece) => (
            <motion.div
              key={piece.id}
              className="absolute h-3 w-2 rounded-sm"
              style={{ background: piece.color, left: piece.left, top: '-5%' }}
              animate={{ y: [0, window.innerHeight + 100], x: [0, piece.x], rotate: [0, 720] }}
              transition={{ duration: piece.duration, delay: piece.delay, repeat: Infinity }}
            />
          ))}
        </motion.div>
      )}
    </section>
  );
}
