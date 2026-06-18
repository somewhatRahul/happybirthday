import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleField from '../components/ParticleField';

const rooms = [
  { id: 'crown', name: 'Crown Room', emoji: '👑', color: '#ffd700', subtitle: 'Compliments fit for a queen',
    items: ["You carry yourself with the grace of royalty.", "Your confidence inspires everyone.", "You make leadership look effortless.", "Every crown wishes it could sit on your head.", "You're the definition of main character energy."], floatingEmoji: '👑' },
  { id: 'dream', name: 'Dream Room', emoji: '🌙', color: '#9c27b0', subtitle: 'Her dreams & manifestations',
    items: ["Build an empire that changes the world.", "Travel to every dream destination.", "Inspire millions with your story.", "Live a life so beautiful it feels like fiction.", "Become everything you've ever dreamed of."], floatingEmoji: '✨' },
  { id: 'smile', name: 'Smile Room', emoji: '😊', color: '#ff6b9d', subtitle: 'Why her smile matters',
    items: ["Your smile literally heals people.", "One smile from you can fix a bad day.", "Scientists should study its power.", "It's the most beautiful thing in this universe.", "The world gets brighter every time you smile."], floatingEmoji: '🌸' },
  { id: 'chaos', name: 'Chaos Room', emoji: '🌪️', color: '#e84057', subtitle: 'The mood swing chronicles',
    items: ["9:00 AM: 'I'm going to conquer the world!'", "9:15 AM: 'I need a nap.'", "10:00 AM: 'I'm fine, everything is fine.'", "10:01 AM: 'Actually nothing is fine.'", "11:00 AM: 'Wait, I look cute today. Life is good.'"], floatingEmoji: '😤' },
];

export default function PrincessCastle() {
  const [activeRoom, setActiveRoom] = useState(null);
  return (
    <section id="castle" className="relative min-h-screen flex flex-col items-center justify-center py-20 overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at bottom right, #2d0a1c 0%, #0a0015 50%, #050010 100%)' }}>
      <ParticleField color="#ffd700" count={20} speed={0.15} />
      <motion.div className="text-center mb-16 px-4 relative z-10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-white/40">✦ Welcome to Her Kingdom ✦</span>
        <h2 className="mt-3 text-3xl md:text-5xl font-[family-name:var(--font-display)] font-bold"
          style={{ background: 'linear-gradient(135deg, #ffd700, #ff6b9d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          The Princess Castle
        </h2>
      </motion.div>
      <motion.div className="relative z-10 mb-8 text-8xl md:text-[10rem] text-center" animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }}>🏰</motion.div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 px-4 max-w-4xl relative z-10">
        {rooms.map((room, i) => (
          <motion.button key={room.id} className="group rounded-2xl p-6 text-center"
            style={{ background: `linear-gradient(145deg, ${room.color}15, ${room.color}05)`, border: `1px solid ${room.color}25` }}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
            whileHover={{ scale: 1.05, boxShadow: `0 20px 60px ${room.color}25` }} onClick={() => setActiveRoom(room)} data-interactive>
            <motion.span className="text-4xl md:text-5xl block mb-3" animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 3 + i, repeat: Infinity }}>{room.emoji}</motion.span>
            <span className="text-sm md:text-base font-[family-name:var(--font-display)] text-white/80 block">{room.name}</span>
            <span className="text-xs text-white/30 mt-1 block">{room.subtitle}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {activeRoom && (
          <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveRoom(null)}>
            <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
            <motion.div className="relative max-w-lg w-full rounded-3xl p-8 md:p-10 overflow-hidden max-h-[80vh] overflow-y-auto"
              style={{ background: `linear-gradient(160deg, ${activeRoom.color}15, rgba(10,0,21,0.95))`, border: `1px solid ${activeRoom.color}30`, boxShadow: `0 0 80px ${activeRoom.color}15` }}
              initial={{ scale: 0.5, y: 100 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.5, y: 100 }} transition={{ type: "spring", damping: 20 }} onClick={(e) => e.stopPropagation()}>
              <div className="text-center mb-8"><span className="text-5xl">{activeRoom.emoji}</span>
                <h3 className="text-2xl md:text-3xl font-[family-name:var(--font-display)] font-bold mt-3" style={{ color: activeRoom.color }}>{activeRoom.name}</h3></div>
              <div className="space-y-4">
                {activeRoom.items.map((item, i) => (
                  <motion.div key={i} className="glass rounded-xl p-4 text-white/80 font-[family-name:var(--font-elegant)] text-lg" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.15 }}>
                    {activeRoom.id === 'chaos' ? <span className="font-mono text-sm">{item}</span> : item}
                  </motion.div>
                ))}
              </div>
              <button className="mt-8 w-full py-3 rounded-full glass text-white/60 hover:text-white transition text-sm tracking-widest uppercase" onClick={() => setActiveRoom(null)} data-interactive>Leave Room ✕</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
