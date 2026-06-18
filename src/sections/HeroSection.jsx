import { motion } from 'framer-motion';
import ParticleField from '../components/ParticleField';

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 30% 50%, #1a0a2e 0%, #0a0015 50%, #000008 100%)' }}
    >
      <ParticleField color="#ff6b9d" count={60} speed={0.3} />
      <ParticleField color="#ffd700" count={20} speed={0.2} />

      {/* Floating decorative elements */}
      {['👑', '✨', '🌸', '💎', '🦋', '🌙'].map((emoji, i) => (
        <motion.span
          key={i}
          className="absolute text-2xl md:text-4xl opacity-20"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
        >
          {emoji}
        </motion.span>
      ))}

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-sm md:text-base tracking-[0.4em] uppercase text-white/40 font-[family-name:var(--font-body)]">
            ✦ A Celebration of Magic ✦
          </span>
        </motion.div>

        <motion.h1
          className="mt-8 text-6xl md:text-8xl lg:text-[10rem] font-[family-name:var(--font-display)] font-bold leading-none"
          style={{
            background: 'linear-gradient(135deg, #ff6b9d 0%, #ffd700 30%, #ff9ec6 60%, #b76e79 100%)',
            backgroundSize: '200% 200%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            animation: 'shimmer 4s ease-in-out infinite',
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          Shreeya
        </motion.h1>

        <motion.p
          className="mt-6 text-xl md:text-3xl font-[family-name:var(--font-elegant)] text-white/70 italic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          "The universe made something perfect, <br className="hidden md:block" />and called her by name."
        </motion.p>

        <motion.div
          className="mt-12 flex items-center justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-white/30 text-sm tracking-widest uppercase font-[family-name:var(--font-body)]">
            Scroll to begin her story
          </span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white/30"
          >
            ↓
          </motion.span>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0015] to-transparent" />
    </section>
  );
}
