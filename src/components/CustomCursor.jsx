import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    const handleMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }

      if (Math.random() > 0.7) {
        const id = Date.now() + Math.random();
        const sparkle = {
          id,
          x: e.clientX + (Math.random() - 0.5) * 30,
          y: e.clientY + (Math.random() - 0.5) * 30,
        };

        setSparkles((prev) => [...prev.slice(-12), sparkle]);
        setTimeout(() => {
          setSparkles((prev) => prev.filter((s) => s.id !== id));
        }, 800);
      }
    };

    const handleEnter = (e) => {
      if (e.target.closest('button, a, [data-interactive]')) {
        setIsHovering(true);
      }
    };

    const handleLeave = (e) => {
      if (e.target.closest('button, a, [data-interactive]')) {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseenter', handleEnter, true);
    document.addEventListener('mouseleave', handleLeave, true);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseenter', handleEnter, true);
      document.removeEventListener('mouseleave', handleLeave, true);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2"
        style={{ left: 0, top: 0 }}
      >
        <motion.div
          animate={{ scale: isHovering ? 1.5 : 1 }}
          transition={{ duration: 0.2 }}
          className="relative"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="drop-shadow-[0_0_8px_rgba(255,107,157,0.8)]"
          >
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill="#ff6b9d"
              stroke="#fff"
              strokeWidth="0.5"
            />
          </svg>

          <div className="absolute inset-0 scale-150 rounded-full bg-pink-400/30 blur-lg" />

          <AnimatePresence>
            {isHovering && (
              <motion.span
                initial={{ opacity: 0, y: 5, scale: 0 }}
                animate={{ opacity: 1, y: -18, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                className="absolute left-1/2 -top-2 -translate-x-1/2 text-sm"
              >
                👑
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {sparkles.map((s) => (
        <motion.div
          key={s.id}
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 0, y: -20 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="fixed z-[9998] pointer-events-none"
          style={{ left: s.x, top: s.y }}
        >
          <span className="text-xs">✨</span>
        </motion.div>
      ))}
    </>
  );
}
