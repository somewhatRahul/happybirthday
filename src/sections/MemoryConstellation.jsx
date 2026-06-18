import { useState, useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, OrbitControls, Float, Sparkles } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import { memories, constellationLines } from '../data/memories';

const modalSparkles = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  return {
    id: i,
    left: `${50 + Math.cos(angle) * 35}%`,
    top: `${50 + Math.sin(angle) * 35}%`,
    delay: i * 0.15,
  };
});

function StarPoint({ memory, onClick, index }) {
  const meshRef = useRef();
  const glowRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.scale.setScalar(hovered ? 1.5 : 1 + Math.sin(state.clock.elapsedTime * 2 + index) * 0.1);
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(2 + Math.sin(state.clock.elapsedTime * 1.5 + index) * 0.5);
      glowRef.current.material.opacity = hovered ? 0.4 : 0.15 + Math.sin(state.clock.elapsedTime + index) * 0.05;
    }
  });

  return (
    <group position={memory.position}>
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshBasicMaterial color={memory.color} transparent opacity={0.15} />
      </mesh>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onClick(memory);
        }}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial color={memory.color} />
      </mesh>
      {hovered && (
        <Text position={[0, 0.4, 0]} fontSize={0.15} color="white" anchorX="center" anchorY="bottom">
          {memory.title}
        </Text>
      )}
    </group>
  );
}

function ConstellationLines() {
  const geometry = useMemo(() => {
    const points = [];
    constellationLines.forEach(([a, b]) => {
      points.push(new THREE.Vector3(...memories[a].position));
      points.push(new THREE.Vector3(...memories[b].position));
    });
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color="#ff6b9d" transparent opacity={0.15} />
    </lineSegments>
  );
}

function Scene({ onStarClick }) {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 5, 5]} intensity={0.5} color="#ff6b9d" />
      <Sparkles count={200} scale={12} size={2} color="#ffd700" speed={0.3} opacity={0.3} />
      <ConstellationLines />
      {memories.map((memory, i) => (
        <Float key={memory.id} speed={1.5} floatIntensity={0.5} rotationIntensity={0.2}>
          <StarPoint memory={memory} onClick={onStarClick} index={i} />
        </Float>
      ))}
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 1.5} minPolarAngle={Math.PI / 3} />
    </>
  );
}

export default function MemoryConstellation() {
  const [selectedMemory, setSelectedMemory] = useState(null);

  return (
    <section
      id="constellation"
      className="relative min-h-screen overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #0a0020 0%, #000008 100%)' }}
    >
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
          <Suspense fallback={null}>
            <Scene onStarClick={setSelectedMemory} />
          </Suspense>
        </Canvas>
      </div>

      <motion.div
        className="pointer-events-none absolute left-0 right-0 top-8 z-10 px-4 text-center md:top-16"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-white/40">
          ✦ Our Story Written in Stars ✦
        </span>
        <h2
          className="mt-3 text-3xl font-[family-name:var(--font-display)] font-bold text-glow md:text-5xl"
          style={{ background: 'linear-gradient(135deg, #ff6b9d, #ffd700)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          Memory Constellation
        </h2>
        <p className="mt-2 text-lg italic text-white/40 font-[family-name:var(--font-elegant)]">
          Click a star to relive a memory
        </p>
      </motion.div>

      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              className="relative w-full max-w-lg rounded-3xl p-8 text-center glass-pink md:p-12"
              initial={{ scale: 0.5, opacity: 0, rotateY: 90 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              exit={{ scale: 0.5, opacity: 0, rotateY: -90 }}
              transition={{ type: 'spring', damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              style={{ boxShadow: `0 0 60px ${selectedMemory.color}30` }}
            >
              {modalSparkles.map((sparkle) => (
                <motion.span
                  key={sparkle.id}
                  className="absolute text-xs"
                  style={{ left: sparkle.left, top: sparkle.top }}
                  animate={{ opacity: [0, 1, 0], scale: [0, 1, 0], rotate: [0, 180, 360] }}
                  transition={{ duration: 2, delay: sparkle.delay, repeat: Infinity }}
                >
                  ✨
                </motion.span>
              ))}

              <div className="mb-4 text-4xl">⭐</div>
              <h3 className="mb-4 text-2xl font-[family-name:var(--font-display)] font-bold md:text-3xl" style={{ color: selectedMemory.color }}>
                {selectedMemory.title}
              </h3>
              <p className="text-lg leading-relaxed text-white/70 font-[family-name:var(--font-elegant)]">
                {selectedMemory.description}
              </p>
              <button
                className="mt-8 rounded-full px-6 py-2 text-sm uppercase tracking-widest text-white/70 transition-colors glass"
                onClick={() => setSelectedMemory(null)}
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
