import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gifts } from '../data/gifts';
import ParticleField from '../components/ParticleField';

function GiftBox({ gift, onOpen, index }) {
  const tilt = index % 2 === 0 ? -4 : 4;

  return (
    <motion.div
      className="relative cursor-pointer"
      data-interactive
      initial={{ opacity: 0, y: 60, rotate: tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      whileHover={{ y: -10, scale: 1.05 }}
      onClick={() => onOpen(gift)}
    >
      <motion.div
        className="relative flex h-32 w-32 flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl md:h-40 md:w-40"
        style={{
          background: `linear-gradient(145deg, ${gift.ribbon}20, ${gift.ribbon}08)`,
          border: `1px solid ${gift.ribbon}30`,
          boxShadow: `0 20px 50px ${gift.ribbon}15`,
        }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3 + index * 0.5, repeat: Infinity }}
      >
        <div className="absolute left-1/2 top-0 h-full w-3 -translate-x-1/2" style={{ background: `${gift.ribbon}30` }} />
        <div className="absolute left-0 top-1/2 h-3 w-full -translate-y-1/2" style={{ background: `${gift.ribbon}30` }} />
        <span className="relative z-10 text-4xl">{gift.emoji}</span>
        <span className="relative z-10 text-xs text-white/50 font-[family-name:var(--font-body)]">
          Tap to open
        </span>
      </motion.div>
    </motion.div>
  );
}

export default function GiftBoxes() {
  const [openedGift, setOpenedGift] = useState(null);

  return (
    <section
      id="gifts"
      className="relative min-h-screen overflow-hidden py-20 flex flex-col items-center justify-center"
      style={{ background: 'radial-gradient(ellipse at top left, #1a0a2e 0%, #0a0015 60%)' }}
    >
      <ParticleField color="#ffd700" count={25} speed={0.2} />

      <motion.div
        className="text-center mb-16 px-4 relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-white/40">
          ✦ Presents for the Princess ✦
        </span>
        <h2
          className="mt-3 text-3xl md:text-5xl font-[family-name:var(--font-display)] font-bold"
          style={{ background: 'linear-gradient(135deg, #ffd700, #ff6b9d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          Digital Gift Boxes
        </h2>
      </motion.div>

      <div className="relative z-10 flex max-w-3xl flex-wrap justify-center gap-6 px-4 md:gap-8">
        {gifts.map((g, i) => (
          <GiftBox key={g.id} gift={g} onOpen={setOpenedGift} index={i} />
        ))}
      </div>

      <AnimatePresence>
        {openedGift && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenedGift(null)}
          >
            <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
            <motion.div
              className="relative max-w-md w-full rounded-3xl p-8 md:p-10 text-center overflow-hidden"
              style={{
                background: `linear-gradient(145deg, ${openedGift.ribbon}15, rgba(10,0,21,0.95))`,
                border: `1px solid ${openedGift.ribbon}30`,
                boxShadow: `0 0 80px ${openedGift.ribbon}15`,
              }}
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 10 }}
              transition={{ type: 'spring', damping: 15 }}
              onClick={(e) => e.stopPropagation()}
            >
              {Array.from({ length: 20 }, (_, i) => {
                const angle = (i / 20) * Math.PI * 2;
                return (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full"
                    style={{ background: openedGift.ribbon, left: '50%', top: '50%' }}
                    initial={{ x: 0, y: 0, opacity: 1 }}
                    animate={{
                      x: Math.cos(angle) * 200,
                      y: Math.sin(angle) * 200,
                      opacity: 0,
                    }}
                    transition={{ duration: 1.5, delay: i * 0.02 }}
                  />
                );
              })}

              <span className="block text-6xl mb-4">{openedGift.emoji}</span>
              <h3 className="mb-4 text-2xl font-[family-name:var(--font-display)] font-bold" style={{ color: openedGift.ribbon }}>
                {openedGift.title}
              </h3>
              <p className="text-lg leading-relaxed text-white/70 font-[family-name:var(--font-elegant)]">
                {openedGift.content}
              </p>
              <button
                className="mt-8 rounded-full px-6 py-2 text-sm uppercase tracking-widest text-white/60 transition hover:text-white glass"
                onClick={() => setOpenedGift(null)}
                data-interactive
              >
                Close ✦
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
