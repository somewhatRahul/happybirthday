import { motion } from 'framer-motion';

export default function SectionWrapper({ children, id, className = '', gradient = 'gradient-night' }) {
  return (
    <motion.section
      id={id}
      className={`relative min-h-screen w-full overflow-hidden ${gradient} ${className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 1 }}
    >
      {children}
    </motion.section>
  );
}
