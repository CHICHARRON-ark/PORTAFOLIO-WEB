import { AnimatePresence, motion } from 'framer-motion'
import { wipeLayer } from '../../utils/animations'

export default function DiagonalWipe({ active, direction = 'open' }) {
  const layers =
    direction === 'open'
      ? [
          { color: '#000000', width: '42%', delay: 0, opacity: 0.98 },
          { color: '#111111', width: '28%', delay: 0.06, opacity: 0.92 },
          { color: '#ffffff', width: '20%', delay: 0.12, opacity: 0.9 },
        ]
      : [
          { color: '#ffffff', width: '32%', delay: 0, opacity: 0.82 },
          { color: '#f5f5f5', width: '22%', delay: 0.04, opacity: 0.7 },
          { color: '#000000', width: '38%', delay: 0.08, opacity: 0.96 },
        ]

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={`wipe-${direction}`}
          className="fixed inset-0 z-[60] pointer-events-none overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, delay: 0.55 }}
        >
          {layers.map((layer, i) => (
            <motion.div
              key={i}
              className="absolute top-0 bottom-0"
              style={{
                width: layer.width,
                backgroundColor: layer.color,
                opacity: layer.opacity,
                transformOrigin: 'center',
              }}
              variants={wipeLayer(layer.delay)}
              initial="initial"
              animate="animate"
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
