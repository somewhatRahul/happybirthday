import { motion } from 'framer-motion';
import { timeline } from '../data/timeline';
import ParticleField from '../components/ParticleField';

export default function FutureTimeline() {
  return (
    <section
      id="timeline"
      className="relative min-h-screen py-20 overflow-hidden"
      style={{ background: 'radial-gradient(circle at bottom left, #2d0a1c 0%, #0a0015 100%)' }}
    >
      <ParticleField color="#b76e79" count={20} speed={0.15} />

      <motion.div
        className="text-center mb-20 px-4 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-white/40">✦ Manifesting the Future ✦</span>
        <h2 className="mt-3 text-3xl md:text-5xl font-[family-name:var(--font-display)] font-bold text-glow"
          style={{ background: 'linear-gradient(135deg, #ffd700, #ff6b9d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          Our Future Timeline
        </h2>
        <p className="mt-2 text-white/40 font-[family-name:var(--font-elegant)] text-lg italic">
          A preview of the magical chapters ahead
        </p>
      </motion.div>

      <div className="relative max-w-4xl mx-auto px-4 z-10">
        {/* Timeline center line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2 hidden md:block" />

        <div className="space-y-16 md:space-y-24">
          {timeline.map((node, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={node.year}
                className={`flex flex-col md:flex-row items-center justify-between ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Space holder for layout */}
                <div className="w-full md:w-[45%] hidden md:block" />

                {/* Center Year Badge */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className="z-20 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-xl md:text-2xl font-[family-name:var(--font-display)] font-bold border"
                  style={{
                    backgroundColor: '#0a0015',
                    borderColor: `${node.color}50`,
                    color: node.color,
                    boxShadow: `0 0 30px ${node.color}30, inset 0 0 15px ${node.color}20`
                  }}
                >
                  {node.year}
                </motion.div>

                {/* Timeline Card */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -50 : 50, y: 25 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full md:w-[45%] mt-6 md:mt-0"
                >
                  <div
                    className="glass rounded-3xl p-6 md:p-8 border relative overflow-hidden"
                    style={{
                      borderColor: `${node.color}20`,
                      boxShadow: `0 10px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)`
                    }}
                  >
                    {/* Glowing highlight */}
                    <div
                      className="absolute top-0 left-0 w-2 h-full"
                      style={{ backgroundColor: node.color }}
                    />

                    <h3 className="text-xl md:text-2xl font-[family-name:var(--font-display)] font-bold mb-4" style={{ color: node.color }}>
                      {node.title}
                    </h3>

                    <ul className="space-y-3">
                      {node.items.map((item, itemIdx) => (
                        <motion.li
                          key={itemIdx}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + itemIdx * 0.1 }}
                          className="flex items-start gap-3 text-white/70 font-[family-name:var(--font-elegant)] text-lg leading-snug"
                        >
                          <span className="text-sm mt-1" style={{ color: node.color }}>✦</span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
