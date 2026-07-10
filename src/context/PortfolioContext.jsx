import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { getProjectById } from '../data/projects'
import { RIVALS_OPEN_DURATION } from '../utils/animations'
import { playCloseSequence, playOpenSequence, resumeAudio } from '../utils/rivalsSound'

const SCREENS = {
  HOME: 'home',
  SELECTION: 'selection',
  DETAIL: 'detail',
}

const TRANSITION = {
  IDLE: 'idle',
  OPENING: 'opening',
  CLOSING: 'closing',
  SIMPLE: 'simple',
}

const PortfolioContext = createContext(null)

export function PortfolioProvider({ children }) {
  const [screen, setScreen] = useState(SCREENS.HOME)
  const [selectedProjectId, setSelectedProjectId] = useState(null)
  const [transitionMode, setTransitionMode] = useState(TRANSITION.IDLE)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const selectedProject = useMemo(
    () => (selectedProjectId ? getProjectById(selectedProjectId) : null),
    [selectedProjectId],
  )

  const simpleNavigate = useCallback((nextScreen, projectId = null) => {
    setIsTransitioning(true)
    setTransitionMode(TRANSITION.SIMPLE)

    setTimeout(() => {
      setScreen(nextScreen)
      if (projectId !== null) setSelectedProjectId(projectId)
      if (nextScreen !== SCREENS.DETAIL) setSelectedProjectId(null)
      setIsTransitioning(false)
      setTransitionMode(TRANSITION.IDLE)
    }, 400)
  }, [])

  const enterPortfolio = useCallback(() => {
    resumeAudio()
    simpleNavigate(SCREENS.SELECTION)
  }, [simpleNavigate])

  const selectProject = useCallback((projectId) => {
    resumeAudio()
    playOpenSequence()

    setSelectedProjectId(projectId)
    setIsTransitioning(true)
    setTransitionMode(TRANSITION.OPENING)

    setTimeout(() => {
      setScreen(SCREENS.DETAIL)
    }, 520)

    setTimeout(() => {
      setIsTransitioning(false)
      setTransitionMode(TRANSITION.IDLE)
    }, RIVALS_OPEN_DURATION * 1000 + 200)
  }, [])

  const goBack = useCallback(() => {
    resumeAudio()
    playCloseSequence()

    setIsTransitioning(true)
    setTransitionMode(TRANSITION.CLOSING)

    setTimeout(() => {
      setScreen(SCREENS.SELECTION)
      setSelectedProjectId(null)
    }, 480)

    setTimeout(() => {
      setIsTransitioning(false)
      setTransitionMode(TRANSITION.IDLE)
    }, RIVALS_OPEN_DURATION * 1000)
  }, [])

  const goBackToHome = useCallback(() => {
    resumeAudio()
    simpleNavigate(SCREENS.HOME)
  }, [simpleNavigate])

  const value = useMemo(
    () => ({
      screen,
      SCREENS,
      TRANSITION,
      selectedProject,
      selectedProjectId,
      transitionMode,
      isTransitioning,
      enterPortfolio,
      selectProject,
      goBack,
      goBackToHome,
    }),
    [
      screen,
      selectedProject,
      selectedProjectId,
      transitionMode,
      isTransitioning,
      enterPortfolio,
      selectProject,
      goBack,
      goBackToHome,
    ],
  )

  return (
    <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const context = useContext(PortfolioContext)
  if (!context) {
    throw new Error('usePortfolio debe usarse dentro de PortfolioProvider')
  }
  return context
}
