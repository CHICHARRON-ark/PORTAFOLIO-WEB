import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import BurnEffect from './effects/BurnEffect'

export default function ProjectCard({
  project,
  index,
  onBurnComplete,
  onBurnStart,
  isDisabled = false,
  dimmed = false,
  resetKey = 0,
}) {
  const accent = project.accentColor
  const [phase, setPhase] = useState('idle')
  const burnActiveRef = useRef(false)

  const isBurning = phase === 'burning'
  const isAsh = phase === 'ash'

  useEffect(() => {
    burnActiveRef.current = false
    setPhase('idle')
  }, [resetKey])

  const handleClick = () => {
    if (isDisabled || phase !== 'idle') return
    burnActiveRef.current = true
    onBurnStart(project.id)
    setPhase('burning')
  }

  const handleBurnComplete = () => {
    if (!burnActiveRef.current) return
    burnActiveRef.current = false
    setPhase('ash')
    onBurnComplete(project.id)
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      disabled={isDisabled && phase === 'idle'}
      className={`
        group relative flex-shrink-0 snap-center
        w-[min(78vw,220px)] sm:w-[240px] md:w-[260px]
        text-left
        focus:outline-none focus-visible:ring-2 focus-visible:ring-rivals-gold/50
        ${isBurning ? 'z-50' : 'z-auto'}
        ${isDisabled && phase === 'idle' ? 'cursor-not-allowed' : 'cursor-pointer'}
      `}
      initial={{ opacity: 0, y: 40 }}
      animate={{
        opacity: dimmed && !isBurning ? 0.25 : 1,
        y: 0,
        scale: dimmed && !isBurning ? 0.95 : isAsh ? 0.92 : 1,
        filter: dimmed && !isBurning ? 'blur(3px)' : 'blur(0px)',
      }}
      transition={{ duration: dimmed ? 0.4 : 0.5, delay: dimmed ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileTap={phase === 'idle' && !isDisabled ? { scale: 0.97 } : {}}
    >
      <motion.div
        className={`relative h-[300px] sm:h-[340px] md:h-[360px] overflow-hidden card-sci ${isAsh ? '' : ''}`}
        animate={
          isBurning
            ? {
                filter: [
                  'brightness(1) sepia(0)',
                  'brightness(1.3) sepia(0.4) saturate(2)',
                  'brightness(0.4) sepia(1) saturate(3)',
                  'brightness(0.2) sepia(1) grayscale(0.8)',
                ],
                backgroundColor: [
                  'rgba(26, 22, 40, 0.55)',
                  'rgba(80, 20, 0, 0.8)',
                  'rgba(30, 10, 5, 0.9)',
                  'rgba(20, 20, 20, 0.95)',
                ],
              }
            : isAsh
              ? {
                  filter: 'brightness(0.3) grayscale(1)',
                  backgroundColor: 'rgba(25, 25, 25, 0.95)',
                }
              : {}
        }
        transition={{ duration: 0.85, ease: 'easeInOut' }}
      >
        {!isAsh && (
          <>
            <div className="absolute inset-0 card-sci-inner-glow pointer-events-none" aria-hidden="true" />

            <div
              className="h-px w-full opacity-40 group-hover:opacity-80 transition-opacity duration-300"
              style={{ background: `linear-gradient(90deg, transparent, ${accent}80, transparent)` }}
              aria-hidden="true"
            />

            <motion.div
              className="relative flex items-center justify-center h-[55%] overflow-hidden"
              animate={isBurning ? { opacity: [1, 0.6, 0], scale: [1, 0.95, 0.8] } : {}}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <div
                className="
                  w-24 h-24 sm:w-28 sm:h-28 rounded-full border
                  flex items-center justify-center overflow-hidden
                  transition-all duration-300
                  group-hover:border-rivals-gold/50
                  group-hover:shadow-[inset_0_0_20px_rgba(245,197,24,0.12)]
                  bg-black/40
                "
                style={{
                  borderColor: `${accent}50`,
                }}
              >
                {project.logo ? (
                  <img
                    src={project.logo}
                    alt=""
                    className="w-[88%] h-[88%] object-contain icon-glow-gold"
                  />
                ) : (
                  <span
                    className="flex items-center justify-center w-full h-full text-3xl font-bold transition-colors duration-300 group-hover:text-rivals-gold"
                    style={{ color: accent }}
                  >
                    {project.title.charAt(0)}
                  </span>
                )}
              </div>
            </motion.div>

            <motion.div
              className="relative px-4 pb-4 pt-2"
              animate={isBurning ? { opacity: [1, 0.4, 0], y: [0, 4, 12] } : {}}
              transition={{ duration: 0.65, delay: 0.2 }}
            >
              <h3 className="text-base sm:text-lg font-bold tracking-wide mb-1 text-text-primary group-hover:text-glow-gold transition-all duration-300">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm text-text-muted line-clamp-2 leading-relaxed">
                {project.shortDescription}
              </p>
              <div className="flex flex-wrap gap-1 mt-3">
                {project.technologies.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="
                      text-[10px] px-2 py-0.5 rounded-sm border
                      border-rivals-purple/15 text-text-muted
                      group-hover:border-rivals-gold/30 group-hover:text-rivals-gold/80
                      transition-all duration-300
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </>
        )}

        {isAsh && (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 0.4, scale: 1 }}
              className="w-20 h-8 rounded-full bg-gradient-to-t from-[#1a1a1a] via-[#333] to-[#555] blur-sm"
              aria-hidden="true"
            />
          </div>
        )}

        {isBurning && <BurnEffect onComplete={handleBurnComplete} />}

        {!isBurning && !isAsh && (
          <>
            <div
              className="absolute top-2 left-2 w-3 h-3 border-t border-l opacity-20 group-hover:opacity-70 group-hover:border-rivals-gold/50 transition-all duration-300"
              aria-hidden="true"
            />
            <div
              className="absolute bottom-2 right-2 w-3 h-3 border-b border-r opacity-20 group-hover:opacity-70 group-hover:border-rivals-gold/50 transition-all duration-300"
              aria-hidden="true"
            />
            <div
              className="
                absolute bottom-0 left-0 right-0 py-2 text-center
                text-[10px] tracking-[0.3em] uppercase font-semibold
                text-rivals-gold/0 group-hover:text-rivals-gold/80
                opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0
                transition-all duration-300
              "
            >
              Seleccionar
            </div>
          </>
        )}
      </motion.div>
    </motion.button>
  )
}
