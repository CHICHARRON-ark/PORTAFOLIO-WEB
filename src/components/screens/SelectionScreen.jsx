import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import ProjectCard from '../ProjectCard'
import GameButton from '../GameButton'
import PS2ParticlesBackground from '../PS2ParticlesBackground'
import { usePortfolio } from '../../context/PortfolioContext'
import { projects } from '../../data/projects'
import { selectionOpenExit, slideFromRight } from '../../utils/animations'

export default function SelectionScreen() {
  const { selectProject, goBackToHome, transitionMode, TRANSITION } = usePortfolio()
  const [burningProjectId, setBurningProjectId] = useState(null)
  const [cardResetKey, setCardResetKey] = useState(0)
  const burnSessionRef = useRef(0)

  const isOpening = transitionMode === TRANSITION.OPENING
  const isClosing = transitionMode === TRANSITION.CLOSING
  const useRivalsMotion = isOpening || isClosing
  const isBurnPhase = burningProjectId !== null

  const resetBurnState = () => {
    burnSessionRef.current += 1
    setBurningProjectId(null)
    setCardResetKey((key) => key + 1)
  }

  useEffect(() => {
    if (isClosing) {
      resetBurnState()
    }
  }, [isClosing])

  const handleBurnStart = (projectId) => {
    setBurningProjectId(projectId)
  }

  const handleBurnComplete = (projectId) => {
    const session = burnSessionRef.current
    selectProject(projectId)

    requestAnimationFrame(() => {
      if (burnSessionRef.current !== session) return
      setBurningProjectId(null)
    })
  }

  return (
    <motion.div
      className="relative min-h-svh flex flex-col safe-pt safe-pb"
      variants={useRivalsMotion ? selectionOpenExit : slideFromRight}
      initial={isClosing ? 'initial' : false}
      animate={isOpening ? 'opening' : isClosing ? 'closing' : 'animate'}
      exit="exit"
    >
      <PS2ParticlesBackground />

      <div className="relative z-20 screen-shell flex flex-col min-h-svh">
        {/* Top bar */}
        <motion.div
          className="flex items-center justify-between gap-4 pt-2 sm:pt-4 pb-2 shrink-0"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: isOpening || isBurnPhase ? 0 : 1, y: isOpening || isBurnPhase ? -10 : 0 }}
          transition={{ delay: 0.2 }}
        >
          <GameButton
            onClick={goBackToHome}
            variant="secondary"
            disabled={isBurnPhase || isOpening}
            className="!min-w-0 !px-4 sm:!px-5 !py-2 !text-[10px] sm:!text-xs shrink-0"
          >
            Regresar
          </GameButton>
          <span className="hidden sm:block text-text-subtle text-[10px] tracking-[0.3em] uppercase">
            {projects.length} {projects.length === 1 ? 'proyecto' : 'proyectos'}
          </span>
        </motion.div>

        {/* Header */}
        <header className="text-center px-2 pb-4 sm:pb-6 shrink-0">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: isOpening || isBurnPhase ? 0 : 1, y: isOpening || isBurnPhase ? -20 : 0 }}
            transition={{ delay: isClosing ? 0.35 : 0.3 }}
            className="text-xl sm:text-3xl md:text-4xl font-black italic text-rivals-title"
          >
            Elige un Proyecto
          </motion.h2>
        </header>

        {/* Cards */}
        <div className="relative flex-1 flex items-center min-h-0 w-full">
          <div className="w-full overflow-x-auto overflow-y-hidden scrollbar-rivals snap-x snap-mandatory">
            <div className="cards-track">
              {projects.map((project, index) => (
                <ProjectCard
                  key={`${project.id}-${cardResetKey}`}
                  project={project}
                  index={index}
                  resetKey={cardResetKey}
                  onBurnStart={handleBurnStart}
                  onBurnComplete={handleBurnComplete}
                  isDisabled={isBurnPhase || isOpening}
                  dimmed={isOpening || (isBurnPhase && burningProjectId !== project.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
