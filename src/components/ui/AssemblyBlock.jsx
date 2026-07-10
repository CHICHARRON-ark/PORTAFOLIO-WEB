import { motion } from 'framer-motion'
import { blockSnap } from '../../utils/animations'

export default function AssemblyBlock({
  children,
  direction = 'right',
  delay = 0,
  className = '',
  onSnap,
}) {
  const variants = blockSnap(direction, delay)

  return (
    <motion.div
      className={`rivals-block overflow-hidden ${className}`}
      variants={variants}
      initial="initial"
      animate="animate"
      onAnimationComplete={() => {
        if (onSnap) onSnap()
      }}
    >
      {children}
    </motion.div>
  )
}
