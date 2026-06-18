import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { books } from '../data/books';
import ParticleField from '../components/ParticleField';

const flyingParticles = Array.from({ length: 20 }, (_, i) => {
  const angle = (i / 20) * Math.PI * 2;
  return {
    id: i,
    x: Math.cos(angle) * (120 + (i % 5) * 12),
    y: Math.sin(angle) * (120 + (i % 5) * 12),
  };
});

function Book({ book, onClick, index }) {
  return (
    <motion.div
      className="group relative cursor-pointer"
      data-interactive
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.8 }}
      whileHover={{ y: -15, rotateZ: [-1, 1, 0] }}
      onClick={() => onClick(book)}
    >
      <motion.div
        className="relative flex h-56 w-40 flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl md:h-64 md:w-48"
        style={{
          background: `linear-gradient(145deg, ${book.color}30, ${book.color}10)`,
          border: `1px solid ${book.color}40`,
          boxShadow: `0 20px 60px ${book.color}20, inset 0 1px 0 ${book.color}30`,
        }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4 + index * 0.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div
          className="absolute left-0 top-0 bottom-0 w-4 rounded-l-2xl"
          style={{ background: `linear-gradient(90deg, ${book.color}40, transparent)` }}
        />
        <span className="text-5xl">{book.cover}</span>
        <span className="px-4 text-center font-[family-name:var(--font-display)] text-sm text-white/80">
          {book.title}
        </span>
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `radial-gradient(circle at center, ${book.color}20, transparent)` }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function MagicalLibrary() {
  const [selectedBook, setSelectedBook] = useState(null);

  return (
    <section
      id="library"
      className="relative min-h-screen overflow-hidden py-20 flex flex-col items-center justify-center"
      style={{ background: 'radial-gradient(ellipse at bottom, #1a0a2e 0%, #0a0015 60%, #050010 100%)' }}
    >
      <ParticleField color="#ffd700" count={30} speed={0.2} />

      <motion.div
        className="relative z-10 mb-16 px-4 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-white/40">
          ✦ What You Forget ✦
        </span>
        <h2
          className="mt-3 text-3xl md:text-5xl font-[family-name:var(--font-display)] font-bold text-glow"
          style={{ background: 'linear-gradient(135deg, #ffd700, #ff6b9d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          The Magical Library
        </h2>
        <p className="mt-3 text-lg italic text-white/40 font-[family-name:var(--font-elegant)]">
          Things you forget about yourself, but the world never does
        </p>
      </motion.div>

      <div className="relative z-10 flex max-w-5xl flex-wrap justify-center gap-6 px-4 md:gap-10">
        {books.map((book, i) => (
          <Book key={book.id} book={book} onClick={setSelectedBook} index={i} />
        ))}
      </div>

      <AnimatePresence>
        {selectedBook && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBook(null)}
          >
            <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
            <motion.div
              className="relative w-full max-w-md overflow-hidden rounded-3xl p-10 text-center"
              style={{
                background: `linear-gradient(145deg, ${selectedBook.color}15, rgba(10,0,21,0.9))`,
                border: `1px solid ${selectedBook.color}30`,
                boxShadow: `0 0 80px ${selectedBook.color}20`,
              }}
              initial={{ scale: 0, rotateY: -180 }}
              animate={{ scale: 1, rotateY: 0 }}
              exit={{ scale: 0, rotateY: 180 }}
              transition={{ type: 'spring', damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              {flyingParticles.map((particle) => (
                <motion.div
                  key={particle.id}
                  className="absolute h-1 w-1 rounded-full"
                  style={{
                    background: selectedBook.color,
                    left: '50%',
                    top: '50%',
                  }}
                  animate={{
                    x: [0, particle.x],
                    y: [0, particle.y],
                    opacity: [1, 0],
                    scale: [1, 0],
                  }}
                  transition={{ duration: 2, delay: particle.id * 0.05, repeat: Infinity, repeatDelay: 3 }}
                />
              ))}

              <span className="mb-6 block text-6xl">{selectedBook.cover}</span>
              <h3
                className="mb-3 text-2xl font-[family-name:var(--font-display)] font-bold md:text-3xl"
                style={{ color: selectedBook.color }}
              >
                {selectedBook.message}
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-white/60 font-[family-name:var(--font-elegant)]">
                {selectedBook.detail}
              </p>
              <button
                className="mt-8 rounded-full px-6 py-2 text-sm uppercase tracking-widest text-white/60 transition hover:text-white glass"
                onClick={() => setSelectedBook(null)}
                data-interactive
              >
                Close Book ✦
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
