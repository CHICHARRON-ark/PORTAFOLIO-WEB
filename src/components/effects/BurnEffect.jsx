import { motion } from 'framer-motion'
import { useMemo } from 'react'

function generateAshes(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: 8 + Math.random() * 84,
    delay: Math.random() * 0.35,
    size: 2 + Math.random() * 5,
    drift: (Math.random() - 0.5) * 50,
    duration: 0.6 + Math.random() * 0.5,
  }))
}

export default function BurnEffect({ onComplete }) {
  const ashes = useMemo(() => generateAshes(28), [])
  const embers = useMemo(() => generateAshes(12), [])

  return (
    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
      {/* Fuego — capas */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[70%] burn-fire-layer"
        initial={{ opacity: 0, scaleY: 0.2 }}
        animate={{
          opacity: [0, 1, 1, 0.9, 0],
          scaleY: [0.2, 1, 1.3, 0.8, 0.3],
        }}
        transition={{ duration: 0.85, times: [0, 0.15, 0.45, 0.75, 1], ease: 'easeOut' }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[50%] burn-fire-core"
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{
          opacity: [0, 1, 1, 0],
          scaleY: [0, 1.1, 1.4, 0.2],
        }}
        transition={{ duration: 0.75, times: [0, 0.2, 0.55, 1], ease: 'easeOut' }}
        aria-hidden="true"
      />

      {/* Chispas */}
      {embers.map((ember) => (
        <motion.div
          key={`ember-${ember.id}`}
          className="absolute rounded-full bg-neon-orange"
          style={{
            left: `${ember.x}%`,
            bottom: '20%',
            width: ember.size,
            height: ember.size,
            boxShadow: '0 0 6px #ff6a00',
          }}
          initial={{ opacity: 0, y: 0, x: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            y: [-20 - Math.random() * 80],
            x: ember.drift,
          }}
          transition={{ duration: ember.duration, delay: ember.delay + 0.1, ease: 'easeOut' }}
          aria-hidden="true"
        />
      ))}

      {/* Cenizas cayendo */}
      {ashes.map((ash) => (
        <motion.div
          key={`ash-${ash.id}`}
          className="absolute rounded-sm bg-ash-particle"
          style={{
            left: `${ash.x}%`,
            top: '30%',
            width: ash.size,
            height: ash.size * 1.4,
          }}
          initial={{ opacity: 0, y: 0, x: 0, rotate: 0 }}
          animate={{
            opacity: [0, 0.9, 0.7, 0],
            y: [0, 40 + Math.random() * 100],
            x: ash.drift,
            rotate: Math.random() * 360,
          }}
          transition={{
            duration: ash.duration,
            delay: 0.45 + ash.delay,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          aria-hidden="true"
        />
      ))}

      {/* Humo */}
      <motion.div
        className="absolute inset-0 burn-smoke"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0.7, 0.3] }}
        transition={{ duration: 0.9, times: [0, 0.3, 0.6, 1] }}
        aria-hidden="true"
      />

      {/* Montículo de ceniza final */}
      <motion.div
        className="absolute inset-x-4 bottom-3 h-3 rounded-full bg-gradient-to-t from-[#2a2a2a] to-[#4a4a4a]"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: [0, 0, 1], scaleX: [0, 0, 1] }}
        transition={{ duration: 0.9, times: [0, 0.72, 1] }}
        onAnimationComplete={onComplete}
        aria-hidden="true"
      />
    </div>
  )
}
