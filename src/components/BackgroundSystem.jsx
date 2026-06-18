import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { seededRange } from '../utils/deterministic';

const floatingStars = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: seededRange(i * 10 + 1, 0, 100),
  top: seededRange(i * 10 + 2, 0, 100),
  size: seededRange(i * 10 + 3, 1, 4),
  delay: seededRange(i * 10 + 4, 0, 5),
  duration: seededRange(i * 10 + 5, 2, 6),
}));

const backgrounds = {
  hero: {
    gradient: 'linear-gradient(135deg, #0a0015 0%, #1a0a2e 50%, #2d0a1c 100%)',
    overlay: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'80\' height=\'80\' viewBox=\'0 0 80 80\'%3E%3Cg fill=\'%23ff6b9d\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10zm10 8c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8zm40 40c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z\'/%3E%3C/g%3E%3C/svg%3E")',
    color: '#ff6b9d'
  },
  constellation: {
    gradient: 'linear-gradient(180deg, #0a0020 0%, #020008 100%)',
    overlay: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.05) 0%, transparent 80%)',
    color: '#ffd700'
  },
  library: {
    gradient: 'linear-gradient(135deg, #2d1b69 0%, #1a0a2e 60%, #0a0015 100%)',
    overlay: 'linear-gradient(rgba(255, 215, 0, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 215, 0, 0.02) 1px, transparent 1px)',
    color: '#ffd700'
  },
  'love-meter': {
    gradient: 'linear-gradient(180deg, #2d0a1c 0%, #0a0015 100%)',
    overlay: 'radial-gradient(circle at 80% 20%, rgba(232, 64, 87, 0.1) 0%, transparent 60%)',
    color: '#e84057'
  },
  castle: {
    gradient: 'linear-gradient(135deg, #4a0e2e 0%, #2d0a1c 50%, #0a0015 100%)',
    overlay: 'radial-gradient(circle at 20% 80%, rgba(255, 215, 0, 0.08) 0%, transparent 50%)',
    color: '#ffd700'
  },
  rollercoaster: {
    gradient: 'linear-gradient(180deg, #0a0015 0%, #1a0a2e 50%, #0a0015 100%)',
    overlay: 'radial-gradient(circle at 50% 50%, rgba(255, 158, 198, 0.05) 0%, transparent 70%)',
    color: '#ff9ec6'
  },
  vault: {
    gradient: 'linear-gradient(135deg, #1a0a0a 0%, #0a0015 100%)',
    overlay: 'radial-gradient(circle at 50% 50%, rgba(255, 0, 0, 0.04) 0%, transparent 60%)',
    color: '#e84057'
  },
  countdown: {
    gradient: 'linear-gradient(180deg, #2d0a1c 0%, #0a0015 100%)',
    overlay: 'radial-gradient(circle at 50% 50%, rgba(255, 215, 0, 0.05) 0%, transparent 70%)',
    color: '#ffd700'
  },
  gifts: {
    gradient: 'linear-gradient(135deg, #1a0a2e 0%, #0a0015 100%)',
    overlay: 'radial-gradient(circle at 10% 30%, rgba(255, 107, 157, 0.08) 0%, transparent 50%)',
    color: '#ff6b9d'
  },
  reasons: {
    gradient: 'linear-gradient(180deg, #0a0015 0%, #1a0a2e 50%, #0a0015 100%)',
    overlay: 'radial-gradient(circle at 90% 70%, rgba(255, 158, 198, 0.05) 0%, transparent 50%)',
    color: '#ff6b9d'
  },
  'photo-galaxy': {
    gradient: 'linear-gradient(135deg, #0a0020 0%, #0a0015 100%)',
    overlay: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.05) 0%, transparent 80%)',
    color: '#ff9ec6'
  },
  'wish-tree': {
    gradient: 'linear-gradient(180deg, #051a05 0%, #0a0015 100%)',
    overlay: 'radial-gradient(circle at 50% 100%, rgba(76, 175, 80, 0.1) 0%, transparent 70%)',
    color: '#4caf50'
  },
  timeline: {
    gradient: 'linear-gradient(135deg, #2d0a1c 0%, #1a0a2e 50%, #0a0015 100%)',
    overlay: 'radial-gradient(circle at 30% 20%, rgba(255, 107, 157, 0.06) 0%, transparent 60%)',
    color: '#b76e79'
  },
  final: {
    gradient: 'linear-gradient(180deg, #050010 0%, #000000 100%)',
    overlay: 'radial-gradient(circle at 50% 50%, rgba(255, 107, 157, 0.08) 0%, transparent 70%)',
    color: '#ff6b9d'
  }
};

export default function BackgroundSystem() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = Object.keys(backgrounds);
      let currentSection = 'hero';

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the section occupies a significant part of the viewport
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run initially
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeBg = backgrounds[activeSection] || backgrounds.hero;

  return (
    <div className="fixed inset-0 w-full h-full -z-50 pointer-events-none transition-all duration-1000 ease-in-out"
      style={{
        background: activeBg.gradient,
      }}
    >
      {/* Texture overlay with smooth fade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          className="absolute inset-0 w-full h-full mix-blend-overlay opacity-30"
          style={{
            backgroundImage: activeBg.overlay.includes('url') ? activeBg.overlay : 'none',
            background: !activeBg.overlay.includes('url') ? activeBg.overlay : undefined,
            backgroundSize: activeBg.overlay.includes('url') ? '80px 80px' : undefined
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        />
      </AnimatePresence>

      {/* Floating particles/stars background */}
      <div className="absolute inset-0 overflow-hidden">
        {floatingStars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white/20 blur-[1px] animate-twinkle"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Ambient glowing blobs */}
      <div className="absolute inset-0 overflow-hidden mix-blend-screen opacity-40">
        <motion.div
          animate={{
            x: [0, 50, -50, 0],
            y: [0, -50, 50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full blur-[120px]"
          style={{
            background: `radial-gradient(circle, ${activeBg.color}33 0%, transparent 70%)`
          }}
        />
        <motion.div
          animate={{
            x: [0, -50, 50, 0],
            y: [0, 50, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full blur-[120px]"
          style={{
            background: `radial-gradient(circle, ${activeBg.color}22 0%, transparent 70%)`
          }}
        />
      </div>
    </div>
  );
}
