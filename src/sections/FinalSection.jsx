import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

function makeParticleTargets(width, height) {
  const textPoints = [];
  const offscreen = document.createElement('canvas');
  offscreen.width = 400;
  offscreen.height = 100;
  const octx = offscreen.getContext('2d');

  if (octx) {
    octx.fillStyle = '#fff';
    octx.font = 'bold 50px Playfair Display, serif';
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillText('SHREEYA', 200, 50);

    const imgData = octx.getImageData(0, 0, 400, 100);
    const step = 4;

    for (let y = 0; y < 100; y += step) {
      for (let x = 0; x < 400; x += step) {
        const index = (y * 400 + x) * 4;
        if (imgData.data[index] > 128) {
          textPoints.push({
            x: (x - 200) * (width < 768 ? 0.75 : 1.3) + width / 2,
            y: (y - 50) * (width < 768 ? 0.75 : 1.3) + height / 2 - 80,
          });
        }
      }
    }
  }

  const heartPoints = [];
  const totalHeartPoints = 250;
  for (let i = 0; i < totalHeartPoints; i++) {
    const t = (i / totalHeartPoints) * Math.PI * 2;
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    heartPoints.push({
      x: hx * (width < 768 ? 8 : 12) + width / 2,
      y: hy * (width < 768 ? 8 : 12) + height / 2 + 100,
    });
  }

  return [...textPoints, ...heartPoints];
}

function createParticles(width, height, combinedTargets) {
  const count = Math.max(combinedTargets.length, 600);

  return Array.from({ length: count }, (_, i) => ({
    x: width / 2 + (Math.random() - 0.5) * 10,
    y: height / 2 + (Math.random() - 0.5) * 10,
    z: Math.random() * 800 + 200,
    size: Math.random() * 2 + 0.5,
    color: ['#ff6b9d', '#ffd700', '#ff9ec6', '#fff', '#e84057'][i % 5],
    alpha: Math.random() * 0.5 + 0.5,
    speed: Math.random() * 1.5 + 0.5,
    targetX: combinedTargets[i % combinedTargets.length].x,
    targetY: combinedTargets[i % combinedTargets.length].y,
  }));
}

export default function FinalSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const canvasRef = useRef(null);
  const [phase, setPhase] = useState(-1);
  const [revealed, setRevealed] = useState(false);
  const [showCredits, setShowCredits] = useState(false);
  const [canInteract, setCanInteract] = useState(false);
  const [sequenceKey, setSequenceKey] = useState(0);

  useEffect(() => {
    if (!isInView) return undefined;

    const timers = [
      setTimeout(() => setPhase(0), 0),
      setTimeout(() => setPhase(1), 3500),
      setTimeout(() => setPhase(2), 7000),
      setTimeout(() => {
        setPhase(3);
        setCanInteract(true);
      }, 10500),
    ];

    return () => timers.forEach(clearTimeout);
  }, [isInView, sequenceKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let particles = [];
    let combinedTargets = [];

    const resize = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
      combinedTargets = makeParticleTargets(width, height);
      particles = createParticles(width, height, combinedTargets);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;
      ctx.fillStyle = '#050010';
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p, idx) => {
        if (revealed) {
          p.x += (p.targetX - p.x) * 0.04;
          p.y += (p.targetY - p.y) * 0.04;
          p.size = Math.max(1, p.size * 0.985);
          p.alpha = Math.min(1, p.alpha + 0.02);

          ctx.beginPath();
          const floatX = Math.sin(Date.now() * 0.001 + idx) * 1.5;
          const floatY = Math.cos(Date.now() * 0.0015 + idx) * 1.5;
          ctx.arc(p.x + floatX, p.y + floatY, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha;
          ctx.fill();
          return;
        }

        p.z -= p.speed * 4;
        if (p.z <= 0) {
          p.z = 800;
          p.x = width / 2 + (Math.random() - 0.5) * 10;
          p.y = height / 2 + (Math.random() - 0.5) * 10;
        }

        const k = 400 / p.z;
        const px = (p.x - width / 2) * k + width / 2;
        const py = (p.y - height / 2) * k + height / 2;

        ctx.beginPath();
        ctx.arc(px, py, p.size * k * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.min(1, (1 - p.z / 800) * p.alpha);
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [revealed]);

  useEffect(() => {
    if (!revealed) return undefined;

    const timer = setTimeout(() => setShowCredits(true), 7000);
    return () => clearTimeout(timer);
  }, [revealed]);

  const textLines = useMemo(
    () => [
      'Out of billions of people...',
      'My favorite person will always be you.',
      'Happy Birthday Shreeya.',
      'I love you.',
    ],
    [],
  );

  const handleReveal = () => {
    if (!canInteract || revealed) return;
    setRevealed(true);
  };

  const handleReplay = () => {
    setPhase(-1);
    setRevealed(false);
    setShowCredits(false);
    setCanInteract(false);
    setSequenceKey((current) => current + 1);
  };

  const handleKeyDown = (event) => {
    if (event.key.toLowerCase() === 'r' && showCredits) {
      event.preventDefault();
      handleReplay();
      return;
    }

    if (!canInteract || revealed) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleReveal();
    }
  };

  return (
    <section
      ref={containerRef}
      id="final"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden outline-none"
      style={{ backgroundColor: '#050010' }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-0 h-full w-full" />

      <div className="pointer-events-none relative z-10 max-w-3xl select-none px-6 text-center">
        <AnimatePresence mode="wait">
          {phase >= 0 && phase <= 3 && !revealed && (
            <motion.h2
              key={`line-${phase}`}
              initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -40, filter: 'blur(10px)' }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="font-[family-name:var(--font-elegant)] text-2xl italic leading-relaxed text-white text-glow-white md:text-4xl"
            >
              {textLines[phase]}
            </motion.h2>
          )}

          {phase === 3 && !revealed && (
            <motion.div
              key="teaser"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="pointer-events-auto mx-auto mt-12 w-full max-w-xl"
            >
              <div className="glass-dark rounded-[2rem] border border-white/10 p-6 md:p-8 shadow-[0_0_80px_rgba(255,107,157,0.16)]">
                <p className="text-xs uppercase tracking-[0.35em] text-white/30">
                  The universe has one more secret
                </p>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold text-glow-gold text-white md:text-5xl">
                  A final surprise is waiting
                </h3>
                <p className="mt-4 font-[family-name:var(--font-elegant)] text-lg leading-relaxed text-white/70 md:text-xl">
                  Click to reveal the heart that was hiding in the stars.
                </p>

                <div className="mt-8 flex flex-col items-center gap-3">
                  <motion.button
                    type="button"
                    onClick={handleReveal}
                    className="rounded-full border border-pink-300/30 bg-white/10 px-8 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white shadow-[0_0_30px_rgba(255,107,157,0.25)] transition hover:bg-white/15"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.98 }}
                    data-interactive
                  >
                    Reveal the Surprise
                  </motion.button>
                  <p className="text-xs tracking-[0.25em] text-white/25">
                    Press Enter or Space
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {revealed && (
            <motion.div
              key="final-credits"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="pointer-events-auto mt-12"
            >
              <div className="mx-auto max-w-2xl rounded-[2rem] border border-white/10 bg-black/25 p-6 backdrop-blur-md md:p-8">
                <p className="text-xs uppercase tracking-[0.3em] text-white/35">
                  For Shreeya
                </p>
                <p className="mt-4 font-[family-name:var(--font-elegant)] text-xl leading-relaxed text-white/80 md:text-2xl">
                  You are the universe, the wish, and the wonder. This was always meant to end with you in the light.
                </p>
                <p className="mt-6 text-sm tracking-[0.25em] uppercase text-white/30">
                  Forever & Always
                </p>
                <div className="mt-8 flex flex-col items-center gap-3">
                  <motion.button
                    type="button"
                    onClick={() => {
                      handleReplay();
                    }}
                    className="rounded-full bg-white/10 px-6 py-2 text-xs uppercase tracking-[0.25em] text-white/70 transition hover:bg-white/20 hover:text-white"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.98 }}
                    data-interactive
                  >
                    Replay the Finale
                  </motion.button>
                  <p className="text-xs tracking-[0.25em] text-white/25">
                    Or press R to replay
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {showCredits && revealed && (
            <motion.div
              key="closing-note"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="mt-8"
            >
              <p className="text-sm tracking-[0.3em] uppercase text-white/30">
                The story is complete
              </p>
              <p className="mt-3 text-xs text-white/15">
                Scroll up to relive the magic
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-black via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/5 via-transparent to-transparent" />
    </section>
  );
}
