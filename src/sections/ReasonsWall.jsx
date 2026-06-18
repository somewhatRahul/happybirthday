import { useState } from 'react';
import { motion } from 'framer-motion';
import { reasons } from '../data/reasons';
import ParticleField from '../components/ParticleField';

export default function ReasonsWall() {
  const [revealed, setRevealed] = useState({});
  const toggle = (i) => setRevealed(p => ({ ...p, [i]: !p[i] }));
  // Show first 30 for performance, rest on demand
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? reasons : reasons.slice(0, 30);

  return (
    <section id="reasons" className="relative min-h-screen py-20 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a0015 0%, #1a0a2e 50%, #0a0015 100%)' }}>
      <ParticleField color="#ff9ec6" count={20} speed={0.15} />
      <motion.div className="text-center mb-16 px-4 relative z-10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-white/40">✦ An Endless List ✦</span>
        <h2 className="mt-3 text-3xl md:text-5xl font-[family-name:var(--font-display)] font-bold"
          style={{ background: 'linear-gradient(135deg, #ff6b9d, #ffd700)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          100 Reasons I Love You
        </h2>
      </motion.div>
      <div className="max-w-6xl mx-auto px-4 relative z-10 columns-2 md:columns-3 lg:columns-4 gap-4">
        {displayed.map((reason, i) => (
          <motion.div key={i} className="break-inside-avoid mb-4 cursor-pointer" data-interactive
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: (i % 10) * 0.05 }} onClick={() => toggle(i)}>
            <motion.div className="glass rounded-xl p-4 relative overflow-hidden"
              whileHover={{ scale: 1.03, boxShadow: '0 10px 40px rgba(255,107,157,0.15)' }}
              style={{ borderColor: revealed[i] ? '#ff6b9d40' : 'transparent' }}>
              <span className="text-xs text-white/30 font-mono">#{i + 1}</span>
              {revealed[i] ? (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white/80 font-[family-name:var(--font-elegant)] text-sm md:text-base mt-1 leading-relaxed">
                  "{reason}"
                </motion.p>
              ) : (
                <div className="mt-1 space-y-1">
                  <div className="h-2 bg-white/10 rounded w-full shimmer" />
                  <div className="h-2 bg-white/10 rounded w-3/4 shimmer" />
                  <p className="text-white/20 text-xs mt-2">Tap to reveal ✨</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        ))}
      </div>
      {!showAll && (
        <motion.div className="text-center mt-8 relative z-10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <motion.button className="px-8 py-3 rounded-full glass text-white/60 hover:text-white text-sm tracking-widest uppercase"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,107,157,0.2)' }} onClick={() => setShowAll(true)} data-interactive>
            Show All 100 Reasons 💝
          </motion.button>
        </motion.div>
      )}
    </section>
  );
}
