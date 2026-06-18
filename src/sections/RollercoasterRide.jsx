import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ParticleField from '../components/ParticleField';

const milestones = [
  { title: 'First Meeting', emoji: '🌟', color: '#ff6b9d', text: 'The universe aligned perfectly for this moment.' },
  { title: 'First Conversation', emoji: '💬', color: '#ffd700', text: 'Words became bridges to something beautiful.' },
  { title: 'Favorite Memories', emoji: '📸', color: '#b76e79', text: "The moments we'll carry in our hearts forever." },
  { title: 'Hard Times', emoji: '🌧️', color: '#9c27b0', text: 'The storms that made us stronger together.' },
  { title: 'Happy Times', emoji: '☀️', color: '#ff9ec6', text: 'Pure joy, laughter, and golden moments.' },
  { title: 'Future Together', emoji: '🚀', color: '#e84057', text: 'The best chapters are yet to be written.' },
];

export default function RollercoasterRide() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  return (
    <section
      ref={containerRef}
      id="rollercoaster"
      className="relative overflow-hidden py-20"
      style={{ background: 'linear-gradient(180deg, #0a0015 0%, #1a0a2e 50%, #0a0015 100%)' }}
    >
      <ParticleField color="#ff9ec6" count={20} speed={0.2} />

      <motion.div
        className="relative z-10 mb-20 px-4 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-white/40">
          ✦ The Journey ✦
        </span>
        <h2
          className="mt-3 text-3xl md:text-5xl font-[family-name:var(--font-display)] font-bold"
          style={{ background: 'linear-gradient(135deg, #ff6b9d, #ffd700)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          Rollercoaster of Feelings
        </h2>
      </motion.div>

      <div className="relative mx-auto max-w-3xl px-8">
        <div className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-white/10" />
        <motion.div
          className="absolute left-1/2 top-0 w-[2px] origin-top -translate-x-1/2"
          style={{ background: 'linear-gradient(180deg, #ff6b9d, #ffd700, #e84057)', height: lineHeight }}
        />

        {milestones.map((m, i) => (
          <motion.div
            key={i}
            className={`relative mb-24 flex items-center gap-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
            initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute left-1/2 z-10 -translate-x-1/2">
              <motion.div
                className="flex h-12 w-12 items-center justify-center rounded-full text-2xl"
                style={{ background: `linear-gradient(135deg, ${m.color}, ${m.color}80)`, boxShadow: `0 0 30px ${m.color}40` }}
                whileInView={{ scale: [0, 1.2, 1] }}
                viewport={{ once: true }}
              >
                {m.emoji}
              </motion.div>
            </div>

            <div className={`w-[calc(50%-40px)] ${i % 2 === 0 ? 'pr-4 text-right' : 'ml-auto pl-4 text-left'}`}>
              <motion.div
                className="glass rounded-2xl p-6"
                style={{ borderColor: `${m.color}20` }}
                whileHover={{ scale: 1.03, boxShadow: `0 10px 40px ${m.color}20` }}
              >
                <h3 className="mb-2 text-xl font-[family-name:var(--font-display)] font-bold" style={{ color: m.color }}>
                  {m.title}
                </h3>
                <p className="text-white/60 font-[family-name:var(--font-elegant)]">{m.text}</p>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
