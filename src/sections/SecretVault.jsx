/* eslint-disable react-hooks/purity */
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleField from '../components/ParticleField';

const vaultVideos = [
  { id: 1, src: "/media/WhatsApp Image 2026-06-18 at 2.43.29 PM (44).jpg ", title: "Magical Reel I" },
  { id: 2, src: "/media/IMG_9940.MOV", title: "Magical Reel II" },
  { id: 3, src: "/media/IMG_9941.MOV", title: "Magical Reel III" },
  { id: 4, src: "/media/IMG_9942.MOV", title: "Magical Reel IV" },
  { id: 5, src: "/media/IMG_9943.MOV", title: "Magical Reel V" },
  { id: 6, src: "/media/IMG_9945.MOV", title: "Magical Reel VI" },
  { id: 7, src: "/media/IMG_9946.MOV", title: "Magical Reel VII" },
  { id: 8, src: "/media/IMG_9947.MOV", title: "Magical Reel VIII" },
  { id: 9, src: "/media/IMG_9948.MOV", title: "Magical Reel IX" },
  { id: 10, src: "/media/IMG_9956.MOV", title: "Magical Reel X" },
  { id: 11, src: "/media/IMG_9957.MOV", title: "Magical Reel XI" },
  { id: 12, src: "/media/IMG_9958.MOV", title: "Magical Reel XII" },
  { id: 13, src: "/media/IMG_9959.MOV", title: "Magical Reel XIII" },
  { id: 14, src: "/media/IMG_9960.MOV", title: "Magical Reel XIV" },
  { id: 15, src: "/media/IMG_9961.MOV", title: "Magical Reel XV" },
  { id: 16, src: "/media/IMG_9962.MOV", title: "Magical Reel XVI" },
  { id: 17, src: "/media/IMG_9967.MOV", title: "Magical Reel XVII" },
  { id: 18, src: "/media/IMG_9968.MOV", title: "Magical Reel XVIII" },
  { id: 19, src: "/media/IMG_9969.MOV", title: "Magical Reel XIX" },
  { id: 20, src: "/media/IMG_9970.MOV", title: "Magical Reel XX" },
  { id: 21, src: "/media/IMG_9971.MOV", title: "Magical Reel XXI" },
  { id: 22, src: "/media/IMG_9972.MOV", title: "Magical Reel XXII" },
  { id: 23, src: "/media/IMG_9974.MOV", title: "Magical Reel XXIII" },
];

export default function SecretVault() {
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);

  // Polaroid hover mouse-tilt
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const polaroidRef = useRef(null);

  const handlePolaroidMouseMove = (e) => {
    if (!polaroidRef.current) return;
    const rect = polaroidRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 15, y: -y * 15 });
  };

  const handlePolaroidMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formatted = password.toLowerCase().trim();
    if (formatted === 'shreeya' || formatted === 'princess') {
      setUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  // Hover video preview handlers
  const handleVideoMouseEnter = (e) => {
    const video = e.currentTarget.querySelector('video');
    if (video) {
      video.play().catch(() => {});
    }
  };

  const handleVideoMouseLeave = (e) => {
    const video = e.currentTarget.querySelector('video');
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  return (
    <section id="vault" className="relative min-h-screen flex flex-col items-center justify-center py-20 overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #1a0a0a 0%, #0a0015 100%)' }}>
      <ParticleField color="#ffd700" count={15} speed={0.1} />
      
      <AnimatePresence mode="wait">
        {!unlocked ? (
          <motion.div key="locked" className="relative z-10 text-center px-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.5 }}>
            <motion.div className="text-8xl md:text-[10rem] mb-8 animate-float">🔐</motion.div>
            <h2 className="text-4xl md:text-6xl font-[family-name:var(--font-display)] font-bold mb-4 text-glow-gold" style={{ color: '#ffd700' }}>
              Secret Vault
            </h2>
            <p className="text-white/50 font-[family-name:var(--font-elegant)] text-lg mb-2">
              This chamber contains private memories.
            </p>
            <p className="text-white/30 text-sm mb-8">Hint: Her first name or what she is 👑</p>
            
            <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
              <motion.input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-64 md:w-80 px-6 py-3 rounded-full glass text-center text-white tracking-widest text-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/50 placeholder-white/20"
                placeholder="Enter password..."
                animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
                style={{ cursor: 'text' }}
              />
              <motion.button
                type="submit"
                className="px-8 py-3 rounded-full font-[family-name:var(--font-display)] tracking-widest uppercase text-sm font-semibold"
                style={{ background: 'linear-gradient(135deg, #ffd700, #b76e79)', color: '#0a0015' }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,215,0,0.4)' }}
                whileTap={{ scale: 0.95 }}
                data-interactive
              >
                Unlock Vault 🔑
              </motion.button>
              {error && (
                <motion.p className="text-red-400 text-sm mt-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  Incorrect password. Try again, princess 💔
                </motion.p>
              )}
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="unlocked"
            className="relative z-10 w-full max-w-6xl px-6 flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", damping: 15 }}
          >
            {/* Celebration particles explosion */}
            {Array.from({ length: 35 }, (_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full pointer-events-none"
                style={{ background: ['#ffd700', '#ff6b9d', '#b76e79'][i % 3], left: '50%', top: '30%' }}
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{ x: (Math.cos((i / 35) * Math.PI * 2)) * (200 + Math.random() * 200), y: (Math.sin((i / 35) * Math.PI * 2)) * (200 + Math.random() * 200) - 100, opacity: 0 }}
                transition={{ duration: 2.5, ease: "easeOut" }}
              />
            ))}

            <h3 className="text-3xl md:text-5xl font-[family-name:var(--font-display)] font-bold mb-12 text-glow-gold text-center" style={{ color: '#ffd700' }}>
              💝 Shreeya's Cinematic Vault 💝
            </h3>

            {/* Split layout: Polaroid & Letter */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full mb-16">
              
              {/* Polaroid Photo Frame */}
              <div className="lg:col-span-4 flex justify-center">
                <motion.div
                  ref={polaroidRef}
                  onMouseMove={handlePolaroidMouseMove}
                  onMouseLeave={handlePolaroidMouseLeave}
                  className="bg-white p-4 pb-10 rounded-sm shadow-2xl border border-neutral-100 max-w-sm w-full cursor-pointer relative"
                  style={{
                    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8)',
                    transformStyle: 'preserve-3d',
                  }}
                  animate={{
                    rotateX: tilt.x,
                    rotateY: tilt.y,
                    rotateZ: -2,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  whileHover={{ scale: 1.05 }}
                  data-interactive
                >
                  <div className="w-full aspect-[4/5] bg-neutral-900 overflow-hidden relative rounded-sm">
                    <img
                      src="/media/WhatsApp Image 2026-06-18 at 2.43.29 PM (62).jpeg"
                      alt="Shreeya Shrivastava"
                      className="w-full h-full object-cover select-none pointer-events-none opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 pointer-events-none" />
                  </div>
                  <div className="mt-5 text-center font-[family-name:var(--font-script)] text-2xl text-neutral-800 tracking-wider">
                    My Beautiful Princess 🌸
                  </div>
                </motion.div>
              </div>

              {/* Secret Letter */}
              <div className="lg:col-span-8 w-full">
                <motion.div
                  className="glass-pink rounded-3xl p-8 md:p-10 text-left border border-white/10"
                  style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)' }}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <h4 className="text-2xl font-[family-name:var(--font-display)] text-yellow-300 mb-6 flex items-center gap-3">
                    <span>💌</span> A Secret Letter for You
                  </h4>
                  <div className="text-white/80 font-[family-name:var(--font-elegant)] text-lg md:text-xl leading-relaxed space-y-6 select-text max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                    <p className="italic">Dear Shreeya,</p>
                    <p className="italic">
                      If you're reading this, it means you found your way into my secret vault. Just like how you found your way into my heart — effortlessly and beautifully.
                    </p>
                    <p className="italic">
                      You are the kind of magic that the world didn't know it needed. You are soft and strong, gentle and fierce, quiet and powerful — all at once. There's a light you carry that makes everything around you glow, and today is a celebration of that beautiful light.
                    </p>
                    <p className="italic">
                      I hope this birthday reminds you of how impossibly special you are. Not because of what you do, but because of who you are. This entire site, these memories, this timeline — they are just small reflections of the universe you represent to me.
                    </p>
                    <p className="italic">
                      Thank you for being you, for filling my life with smiles, and for being the best adventure I've ever had.
                    </p>
                    <p className="italic">
                      Forever yours,<br />
                      Someone who thinks you're the absolute best thing the universe ever made. 💝
                    </p>
                  </div>
                </motion.div>
              </div>

            </div>

            {/* Video Film Strip Reel */}
            <div className="w-full text-left">
              <h4 className="text-xl md:text-2xl font-[family-name:var(--font-display)] text-glow text-white font-bold mb-6 px-2 flex items-center gap-3">
                <span>🎬</span> Our Cinematic Archives
                <span className="text-sm font-normal text-white/40 font-[family-name:var(--font-elegant)] italic ml-2">
                  (Hover to peek, click to play full theater mode)
                </span>
              </h4>

              {/* Horizontal Film Reel */}
              <div className="flex gap-6 overflow-x-auto pb-6 pt-2 px-2 snap-x scrollbar-thin scrollbar-track-neutral-900 scrollbar-thumb-pink-500 max-w-full">
                {vaultVideos.map((video, idx) => (
                  <motion.div
                    key={video.id}
                    onMouseEnter={handleVideoMouseEnter}
                    onMouseLeave={handleVideoMouseLeave}
                    onClick={() => setActiveVideo(video)}
                    className="flex-shrink-0 w-64 md:w-72 aspect-video rounded-2xl glass overflow-hidden cursor-pointer relative group border border-white/10 snap-start"
                    style={{
                      boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                      transformStyle: 'preserve-3d'
                    }}
                    whileHover={{
                      scale: 1.03,
                      borderColor: '#ff6b9d50',
                      boxShadow: '0 15px 40px rgba(255,107,157,0.2)'
                    }}
                    transition={{ duration: 0.3 }}
                    data-interactive
                  >
                    {/* Video Preloader / Thumbnail */}
                    <div className="w-full h-full bg-black/60 relative">
                      <video
                        src={video.src}
                        preload="metadata"
                        muted
                        playsInline
                        loop
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                      />
                      {/* Dark Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />

                      {/* Play Button Indicator */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:scale-110 transition-transform duration-300">
                        <div className="w-12 h-12 rounded-full bg-pink-500/20 group-hover:bg-pink-500/80 border border-white/20 flex items-center justify-center backdrop-blur-sm transition-colors duration-300">
                          <svg className="w-5 h-5 fill-white ml-0.5" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>

                      {/* Video Title Card */}
                      <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                        <span className="text-white/40 text-xs font-[family-name:var(--font-elegant)] block mb-1">
                          Scene {idx + 1}
                        </span>
                        <h5 className="font-[family-name:var(--font-display)] font-semibold text-white text-base truncate">
                          {video.title}
                        </h5>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen Cinema overlay */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
          >
            {/* Sparkles background inside theater */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 15 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-pink-400/20"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    fontSize: `${Math.random() * 20 + 10}px`
                  }}
                  animate={{
                    opacity: [0, 0.4, 0],
                    scale: [0.5, 1, 0.5],
                    y: [0, -40, 0]
                  }}
                  transition={{
                    duration: 3 + Math.random() * 3,
                    repeat: Infinity,
                    delay: Math.random() * 2
                  }}
                >
                  ♥
                </motion.div>
              ))}
            </div>

            <motion.div
              className="relative max-w-4xl w-full aspect-video rounded-3xl overflow-hidden glass border border-white/20"
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              transition={{ type: "spring", damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              style={{ boxShadow: '0 0 100px rgba(255,107,157,0.3)' }}
            >
              <video
                src={activeVideo.src}
                autoPlay
                controls
                className="w-full h-full object-contain bg-black"
                style={{ cursor: 'auto' }}
              />

              {/* Top Theater Header */}
              <div className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-black/80 to-transparent flex justify-between items-center pointer-events-none">
                <div>
                  <span className="text-rose-gold-light text-xs font-[family-name:var(--font-elegant)] tracking-wider uppercase block mb-1">
                    Currently Playing
                  </span>
                  <h4 className="text-xl md:text-2xl font-[family-name:var(--font-display)] font-semibold text-white">
                    {activeVideo.title}
                  </h4>
                </div>
                <button
                  className="pointer-events-auto w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white text-lg transition-colors cursor-pointer"
                  onClick={() => setActiveVideo(null)}
                  data-interactive
                >
                  ✕
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
