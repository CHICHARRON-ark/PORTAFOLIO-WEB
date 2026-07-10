import { motion } from 'framer-motion'

import GameButton from '../GameButton'

import PS3Background from '../PS3Background'

import { usePortfolio } from '../../context/PortfolioContext'

import { homeEntrance } from '../../utils/animations'



export default function HomeScreen() {

  const { enterPortfolio } = usePortfolio()



  return (

    <motion.div

      className="relative flex flex-col items-center justify-center min-h-svh safe-pt safe-pb px-4 sm:px-6"

      initial={{ opacity: 0 }}

      animate={{ opacity: 1 }}

      exit={{ opacity: 0, y: -30, transition: { duration: 0.4 } }}

    >

      <PS3Background />

      <div

        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.5)_0%,transparent_55%)]"

        aria-hidden="true"

      />



      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-white bg-black/40 backdrop-blur-md px-6 py-8 sm:px-10 sm:py-10">

        <div className="flex flex-col items-center text-center">

          <motion.div

            custom={0.1}

            variants={homeEntrance}

            initial="initial"

            animate="animate"

            className="relative mb-6 sm:mb-8"

          >

            <div className="absolute -inset-3 rounded-full bg-rivals-gold/25 blur-xl" aria-hidden="true" />

            <div className="relative w-28 h-28 sm:w-36 md:w-40 sm:h-36 md:h-40 rounded-full border-2 border-rivals-gold/70 overflow-hidden bg-[#0a1628] box-glow-gold">

              <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-[#121e35] to-[#060d1a]">

                <span className="text-4xl sm:text-5xl md:text-6xl font-black italic text-rivals-gold text-glow-gold">

                  K

                </span>

              </div>

            </div>

          </motion.div>



          <motion.p

            custom={0.25}

            variants={homeEntrance}

            initial="initial"

            animate="animate"

            className="text-rivals-gold text-[10px] sm:text-xs md:text-sm tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-3 font-semibold home-text-shadow"

          >

            Desarrollador Web

          </motion.p>



          <motion.h1

            custom={0.35}

            variants={homeEntrance}

            initial="initial"

            animate="animate"

            className="text-2xl sm:text-4xl md:text-5xl font-black mb-3 sm:mb-4 italic home-title-shadow"

          >

            Kevin Dev

          </motion.h1>



          <motion.p

            custom={0.45}

            variants={homeEntrance}

            initial="initial"

            animate="animate"

            className="text-white/90 text-sm sm:text-base leading-relaxed mb-8 sm:mb-10 max-w-md home-text-shadow"

          >

            Desarrollador Web Full Stack centrado en JavaScript, HTML y CSS. Me encanta

            combinar la lógica del código con mi gusto por el diseño visual para crear

            aplicaciones web que no solo funcionen al 100%, sino que también se vean

            geniales.

          </motion.p>



          <motion.div

            custom={0.6}

            variants={homeEntrance}

            initial="initial"

            animate="animate"

            className="w-full flex justify-center"

          >

            <GameButton onClick={enterPortfolio} variant="gold" className="w-full max-w-[220px] sm:max-w-none sm:w-auto">

              Entrar

            </GameButton>

          </motion.div>



          <motion.p

            custom={0.75}

            variants={homeEntrance}

            initial="initial"

            animate="animate"

            className="mt-6 sm:mt-8 text-white/55 text-[10px] tracking-[0.3em] uppercase home-text-shadow"

          >

         

          </motion.p>

        </div>

      </div>

    </motion.div>

  )

}


