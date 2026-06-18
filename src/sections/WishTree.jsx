import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { wishes } from '../data/wishes';
import ParticleField from '../components/ParticleField';

function Leaf({ wish, onClick, index }) {
  return (
    <motion.div className="absolute cursor-pointer" data-interactive
      style={{ left: `${wish.x || 20 + (index % 4) * 18}%`, top: `${wish.y || 15 + Math.floor(index / 4) * 22}%` }}
      initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }} transition={{ delay: index * 0.1, type: "spring" }}
      whileHover={{ scale: 1.2 }} onClick={() => onClick(wish)}>
      <motion.div animate={{ y: [0, -5, 0], rotate: [0, 3, -3, 0] }} transition={{ duration: 3 + index * 0.3, repeat: Infinity }}>
        <div className="w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center text-lg md:text-2xl"
          style={{ background: `${wish.color}25`, boxShadow: `0 0 20px ${wish.color}20`, border: `1px solid ${wish.color}30` }}>
          {wish.emoji}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function WishTree() {
  const [activeWish, setActiveWish] = useState(null);
  const [fallen, setFallen] = useState({});

  const handleClick = (wish) => {
    setFallen(p => ({ ...p, [wish.id]: true }));
    setActiveWish(wish);
  };

  return (
    <section id="wish-tree" className="relative min-h-screen flex flex-col items-center justify-center py-20 overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at bottom, #0a1a0a 0%, #0a0015 60%)' }}>
      <ParticleField color="#4caf50" count={20} speed={0.15} />
      <motion.div className="text-center mb-8 px-4 relative z-10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-white/40">✦ Make a Wish ✦</span>
        <h2 className="mt-3 text-3xl md:text-5xl font-[family-name:var(--font-display)] font-bold"
          style={{ background: 'linear-gradient(135deg, #4caf50, #ffd700)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          The Wish Tree
        </h2>
        <p className="mt-3 text-white/40 font-[family-name:var(--font-elegant)] text-lg italic">Click a leaf to make a wish for Shreeya</p>
      </motion.div>
      
      {/* Tree */}
      <div className="relative z-10 w-full max-w-2xl h-[500px] md:h-[600px]">
        {/* Trunk */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 md:w-12 h-40 md:h-52 rounded-t-full"
          style={{ background: 'linear-gradient(180deg, #5d4037, #3e2723)' }} />
        {/* Canopy */}
        <motion.div className="absolute bottom-32 md:bottom-44 left-1/2 -translate-x-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, #1b5e2040, #1b5e2010)', border: '1px solid #4caf5015' }}
          animate={{ scale: [1, 1.02, 1] }} transition={{ duration: 5, repeat: Infinity }} />
        {/* Leaves/wishes */}
        {wishes.map((w, i) => !fallen[w.id] && <Leaf key={w.id} wish={w} onClick={handleClick} index={i} />)}
      </div>

      {/* Wish reveal */}
      <AnimatePresence>
        {activeWish && (
          <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveWish(null)}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div className="relative glass rounded-3xl p-10 text-center max-w-sm"
              style={{ boxShadow: `0 0 60px ${activeWish.color}20` }}
              initial={{ y: -100, opacity: 0, rotate: -20 }} animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: 100, opacity: 0 }} transition={{ type: "spring", damping: 15 }} onClick={(e) => e.stopPropagation()}>
              <motion.span className="text-6xl block mb-4" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>{activeWish.emoji}</motion.span>
              <p className="text-white/30 text-xs uppercase tracking-widest mb-2">A wish for Shreeya</p>
              <h3 className="text-2xl md:text-3xl font-[family-name:var(--font-display)] font-bold" style={{ color: activeWish.color }}>{activeWish.text}</h3>
              <motion.p className="mt-4 text-white/50 font-[family-name:var(--font-elegant)] italic">May this wish find its way to you ✨</motion.p>
              <button className="mt-6 px-6 py-2 rounded-full glass text-white/50 text-sm tracking-widest uppercase" onClick={() => setActiveWish(null)} data-interactive>Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
