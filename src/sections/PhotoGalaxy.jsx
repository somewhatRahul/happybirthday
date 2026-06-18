import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleField from '../components/ParticleField';

const galaxyPhotos = [
  { id: 1, emoji: '🌸', title: 'Princess Aesthetics', desc: 'Always matching the dreamy vibe', color: '#ff6b9d' },
  { id: 2, emoji: '💄', title: 'Pinterest Mood', desc: 'Living the aesthetic life everyday', color: '#ffd700' },
  { id: 3, emoji: '🎡', title: 'Coachella Luxury', desc: 'Golden hour and festival vibes', color: '#b76e79' },
  { id: 4, emoji: '👑', title: 'Sanrio Cute', desc: 'Soft, pink, and absolutely adorable', color: '#ff9ec6' },
  { id: 5, emoji: '✨', title: 'Sparkle & Glow', desc: 'Shining brighter than the stars', color: '#e84057' },
  { id: 6, emoji: '🧁', title: 'Sweet Moments', desc: 'Life is sweeter with you in it', color: '#d4a5a5' },
];

function OrbitCard({ photo, angle, radiusX, radiusY, speed, mousePos, onSelect }) {
  const cardRef = useRef(null);
  const [currentAngle, setCurrentAngle] = useState(angle);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;

    let animId;
    const update = () => {
      setCurrentAngle((prev) => (prev + speed) % (Math.PI * 2));
      animId = requestAnimationFrame(update);
    };

    animId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animId);
  }, [isHovered, speed]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    cardRef.current.style.setProperty('--rotate-x', `${-y / (rect.height / 50)}deg`);
    cardRef.current.style.setProperty('--rotate-y', `${x / (rect.width / 50)}deg`);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current) {
      cardRef.current.style.setProperty('--rotate-x', '0deg');
      cardRef.current.style.setProperty('--rotate-y', '0deg');
    }
  };

  let x = Math.cos(currentAngle) * radiusX;
  let y = Math.sin(currentAngle) * radiusY;
  const zIndex = Math.round((Math.sin(currentAngle) + 1) * 50);
  const scale = 0.7 + (Math.sin(currentAngle) + 1) * 0.15;
  const opacity = 0.4 + (Math.sin(currentAngle) + 1) * 0.3;

  if (mousePos) {
    const rx = (mousePos.x - window.innerWidth / 2) * 0.05;
    const ry = (mousePos.y - window.innerHeight / 2) * 0.05;
    x += rx * (zIndex / 100);
    y += ry * (zIndex / 100);
  }

  return (
    <div
      className="absolute"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: `translate(-50%, -50%) scale(${scale})`,
        zIndex,
        opacity,
        transition: isHovered ? 'none' : 'opacity 0.3s, transform 0.3s',
      }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(photo)}
        className="transform-style-3d relative h-52 w-40 select-none cursor-pointer rounded-3xl glass p-4 flex flex-col justify-between border border-white/10 md:h-64 md:w-48"
        style={{
          rotateX: 'var(--rotate-x, 0deg)',
          rotateY: 'var(--rotate-y, 0deg)',
          transformStyle: 'preserve-3d',
          boxShadow: `0 10px 40px rgba(0,0,0,0.5), 0 0 20px ${photo.color}20`,
        }}
        whileHover={{
          scale: 1.05,
          borderColor: `${photo.color}50`,
          boxShadow: `0 20px 50px ${photo.color}30`,
        }}
        data-interactive
      >
        <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-tr from-transparent via-white/5 to-transparent" />

        <div className="flex items-start justify-between">
          <span className="text-3xl drop-shadow-[0_4px_6px_rgba(0,0,0,0.2)]">{photo.emoji}</span>
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: photo.color, boxShadow: `0 0 10px ${photo.color}` }} />
        </div>

        <div style={{ transform: 'translateZ(20px)' }}>
          <h4 className="font-[family-name:var(--font-display)] text-base font-bold text-white md:text-lg" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
            {photo.title}
          </h4>
          <p className="mt-1 text-xs italic leading-tight text-white/60 font-[family-name:var(--font-elegant)]">
            {photo.desc}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function PhotoGalaxy() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({ rx: 350, ry: 120 });

  useEffect(() => {
    const handleMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setDimensions({ rx: 160, ry: 70 });
      } else {
        setDimensions({ rx: 400, ry: 150 });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section
      id="photo-galaxy"
      className="relative min-h-screen overflow-hidden py-20 flex flex-col items-center justify-center"
      style={{ background: 'radial-gradient(circle at center, #130022 0%, #050010 100%)' }}
    >
      <ParticleField color="#ff9ec6" count={25} speed={0.15} />

      <motion.div
        className="pointer-events-none relative z-10 mb-12 px-4 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-white/40">
          ✦ Orbiting Memories ✦
        </span>
        <h2
          className="mt-3 text-3xl font-[family-name:var(--font-display)] font-bold text-glow md:text-5xl"
          style={{ background: 'linear-gradient(135deg, #ff6b9d, #ffd700)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          Photo Galaxy
        </h2>
        <p className="mt-2 text-lg italic text-white/40 font-[family-name:var(--font-elegant)]">
          Hover over cards to examine closer. Mouse movements tilt the universe.
        </p>
      </motion.div>

      <div className="relative flex h-[400px] w-full max-w-5xl items-center justify-center md:h-[600px]">
        <motion.div
          className="relative z-40 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-luxury-pink to-soft-red md:h-24 md:w-24"
          animate={{
            scale: [1, 1.15, 1],
            boxShadow: [
              '0 0 40px rgba(255,107,157,0.4)',
              '0 0 80px rgba(255,107,157,0.7)',
              '0 0 40px rgba(255,107,157,0.4)',
            ],
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          data-interactive
        >
          <svg className="h-8 w-8 fill-white md:h-12 md:w-12" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <div className="pointer-events-none absolute h-[200%] w-[200%] rounded-full border border-white/5" />
        </motion.div>

        {galaxyPhotos.map((photo, index) => {
          const startAngle = (index / galaxyPhotos.length) * Math.PI * 2;
          return (
            <OrbitCard
              key={photo.id}
              photo={photo}
              angle={startAngle}
              radiusX={dimensions.rx}
              radiusY={dimensions.ry}
              speed={0.002}
              mousePos={mousePos}
              onSelect={setSelectedPhoto}
            />
          );
        })}
      </div>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -3 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.8, rotate: 3 }}
              className="relative w-full max-w-md rounded-3xl border border-white/20 p-6 text-center glass md:p-8"
              style={{ boxShadow: `0 30px 100px ${selectedPhoto.color}30` }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="mb-6 flex h-64 w-full items-center justify-center rounded-2xl text-8xl"
                style={{
                  background: `linear-gradient(135deg, ${selectedPhoto.color}20, ${selectedPhoto.color}05)`,
                  border: `1px solid ${selectedPhoto.color}30`,
                }}
              >
                {selectedPhoto.emoji}
              </div>

              <h3 className="mb-2 text-2xl font-[family-name:var(--font-display)] font-bold text-white">
                {selectedPhoto.title}
              </h3>
              <p className="mb-6 text-lg leading-relaxed text-white/70 font-[family-name:var(--font-elegant)]">
                {selectedPhoto.desc}
              </p>

              <button
                onClick={() => setSelectedPhoto(null)}
                className="rounded-full px-8 py-2.5 text-xs uppercase tracking-widest text-white/80 transition glass hover:text-white"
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
