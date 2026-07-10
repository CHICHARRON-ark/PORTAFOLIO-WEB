import { motion } from 'framer-motion'

const variants = {
  primary: {
    base: 'border-rivals-gold bg-rivals-gold text-game-bg hover:bg-rivals-gold-bright hover:box-glow-gold skew-x-[-6deg]',
    glow: 'from-rivals-gold-bright/40 to-transparent',
  },
  secondary: {
    base: 'border-text-primary/60 text-text-primary bg-transparent hover:bg-white/10 hover:border-rivals-gold/50 skew-x-[-6deg]',
    glow: 'from-rivals-gold/15 to-transparent',
  },
  gold: {
    base: 'border-rivals-gold bg-rivals-gold text-game-bg hover:bg-rivals-gold-bright hover:box-glow-gold skew-x-[-6deg]',
    glow: 'from-rivals-gold-bright/40 to-transparent',
  },
}

export default function GameButton({
  children,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
}) {
  const style = variants[variant] ?? variants.primary

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        group relative overflow-hidden
        px-6 py-3 min-w-[140px] sm:min-w-[160px]
        w-full sm:w-auto max-w-full
        font-bold tracking-[0.2em] uppercase text-sm
        border-2 backdrop-blur-md
        transition-all duration-300 ease-out
        disabled:opacity-40 disabled:cursor-not-allowed
        ${style.base} ${className}
      `}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      <span
        className={`
          absolute inset-0 bg-gradient-to-r ${style.glow}
          opacity-0 group-hover:opacity-100 transition-opacity duration-300
        `}
        aria-hidden="true"
      />
      <span className="relative z-10 block skew-x-[6deg]">{children}</span>
    </motion.button>
  )
}
