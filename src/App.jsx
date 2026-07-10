import { AnimatePresence, motion } from 'framer-motion'
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext'
import HomeScreen from './components/screens/HomeScreen'
import SelectionScreen from './components/screens/SelectionScreen'
import DetailScreen from './components/screens/DetailScreen'
import DiagonalWipe from './components/transitions/DiagonalWipe'

function ScreenRouter() {
  const { screen, SCREENS, transitionMode, TRANSITION, isTransitioning } = usePortfolio()

  const isRivalsTransition =
    transitionMode === TRANSITION.OPENING || transitionMode === TRANSITION.CLOSING
  const showSimpleOverlay = isTransitioning && transitionMode === TRANSITION.SIMPLE
  const wipeDirection = transitionMode === TRANSITION.CLOSING ? 'close' : 'open'

  return (
    <div className="relative min-h-svh overflow-hidden bg-black">
      <div className="fixed inset-0 scanlines opacity-20 pointer-events-none z-50" aria-hidden="true" />

      {/* Simple fade overlay (home → selection only) */}
      <AnimatePresence>
        {showSimpleOverlay && (
          <motion.div
            key="simple-overlay"
            className="fixed inset-0 z-40 bg-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Marvel Rivals diagonal wipe */}
      <DiagonalWipe active={isRivalsTransition} direction={wipeDirection} />

      <AnimatePresence mode="sync">
        {(screen === SCREENS.SELECTION || transitionMode === TRANSITION.OPENING) && (
          <motion.div key="selection" className="absolute inset-0 z-10">
            <SelectionScreen />
          </motion.div>
        )}

        {(screen === SCREENS.DETAIL || transitionMode === TRANSITION.CLOSING) && (
          <motion.div key="detail" className="absolute inset-0 z-20">
            <DetailScreen />
          </motion.div>
        )}

        {screen === SCREENS.HOME && transitionMode === TRANSITION.IDLE && (
          <motion.div key="home" className="absolute inset-0 z-10">
            <HomeScreen />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function App() {
  return (
    <PortfolioProvider>
      <ScreenRouter />
    </PortfolioProvider>
  )
}
