import { motion } from 'framer-motion'
import AssemblyBlock from '../ui/AssemblyBlock'

import GameButton from '../GameButton'

import PS5Background from '../PS5Background'

import { usePortfolio } from '../../context/PortfolioContext'

import { rivalsAccentBar, rivalsDetailRoot } from '../../utils/animations'

import { playBlockSnapSound } from '../../utils/rivalsSound'



export default function DetailScreen() {

  const { selectedProject, goBack, transitionMode, TRANSITION } = usePortfolio()



  if (!selectedProject) return null



  const isClosing = transitionMode === TRANSITION.CLOSING



  return (

    <motion.div

      className="relative min-h-svh overflow-x-hidden overflow-y-auto safe-pt safe-pb"

      variants={rivalsDetailRoot}

      initial="initial"

      animate={

        isClosing

          ? { opacity: 0, x: '40%', transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }

          : 'animate'

      }

      exit="exit"

    >

      <PS5Background />



      <div

        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.2)_0%,transparent_60%)]"

        aria-hidden="true"

      />



      <motion.div

        className="absolute top-0 left-0 right-0 h-1 sm:h-1.5 origin-left z-20"

        style={{

          background: 'linear-gradient(90deg, #f5c518, #aec6cf, transparent)',

        }}

        variants={rivalsAccentBar}

        initial="initial"

        animate="animate"

        aria-hidden="true"

      />



      <div className="relative z-10 screen-shell min-h-svh flex flex-col">

        <div className="pt-3 sm:pt-4 pb-4 sm:pb-6 shrink-0">

          <AssemblyBlock direction="left" delay={0.18} onSnap={playBlockSnapSound}>

            <GameButton

              onClick={goBack}

              variant="secondary"

              className="!min-w-0 !px-4 sm:!px-5 !py-2 !text-[10px] sm:!text-xs"

            >

              Regresar

            </GameButton>

          </AssemblyBlock>

        </div>



        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-6 pb-6 sm:pb-8 lg:items-start xl:items-center">

          <AssemblyBlock

            direction="left"

            delay={0.28}

            onSnap={playBlockSnapSound}

            className="lg:col-span-5 w-full"

          >

            <div className="rivals-block-inner w-full min-h-[240px] sm:min-h-[300px] lg:min-h-[420px] xl:min-h-[480px] flex items-center justify-center relative">

              <div

                className="absolute inset-0 opacity-40 pointer-events-none"

                style={{

                  background:

                    'radial-gradient(ellipse at 50% 50%, rgba(174,198,207,0.15) 0%, transparent 65%)',

                }}

                aria-hidden="true"

              />



              <div className="relative z-10 flex flex-col items-center py-6 sm:py-10">
                <div className="w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full border-2 border-rivals-gold/70 flex items-center justify-center bg-black/50 box-glow-gold overflow-hidden p-2 sm:p-3">
                  <img
                    src={selectedProject.logo}
                    alt="Logo Econopharma"
                    className="w-[92%] h-[92%] object-contain icon-glow-gold"
                  />
                </div>
              </div>

            </div>

          </AssemblyBlock>



          <div className="lg:col-span-7 flex flex-col gap-3 sm:gap-4 w-full min-w-0">

            <AssemblyBlock direction="right" delay={0.42} onSnap={playBlockSnapSound}>

              <div className="rivals-block-inner px-4 sm:px-5 py-3 border-l-4 border-l-rivals-gold">

                <span className="text-[9px] sm:text-[10px] tracking-[0.35em] sm:tracking-[0.45em] uppercase font-bold text-[#aec6cf] home-text-shadow">

                  ◆ Proyecto Desbloqueado

                </span>

              </div>

            </AssemblyBlock>



            <AssemblyBlock direction="right" delay={0.52} onSnap={playBlockSnapSound}>

              <div className="rivals-block-inner px-4 sm:px-5 py-3 sm:py-4">

                <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black italic uppercase tracking-tight leading-tight break-words home-title-shadow">

                  {selectedProject.title}

                </h2>

              </div>

            </AssemblyBlock>



            <AssemblyBlock direction="right" delay={0.62} onSnap={playBlockSnapSound}>

              <div className="rivals-block-inner px-4 sm:px-5 py-3 sm:py-4">

                <p className="text-[9px] sm:text-[10px] tracking-[0.35em] sm:tracking-[0.4em] uppercase text-[#aec6cf]/80 mb-3 home-text-shadow">

                  Tecnologías

                </p>

                <div className="flex flex-wrap gap-1.5 sm:gap-2">

                  {selectedProject.technologies.map((tech) => (

                    <span

                      key={tech}

                      className="px-2.5 sm:px-3 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wide border border-white/30 text-white/90 bg-white/5"

                    >

                      {tech}

                    </span>

                  ))}

                </div>

              </div>

            </AssemblyBlock>



            <AssemblyBlock direction="right" delay={0.72} onSnap={playBlockSnapSound}>

              <div className="rivals-block-inner px-4 sm:px-5 py-3 sm:py-4">

                <p className="text-[9px] sm:text-[10px] tracking-[0.35em] sm:tracking-[0.4em] uppercase text-[#aec6cf]/80 mb-2 home-text-shadow">

                  Descripción

                </p>

                <p className="text-sm sm:text-base text-white/90 leading-relaxed home-text-shadow">

                  {selectedProject.longDescription}

                </p>

              </div>

            </AssemblyBlock>



            <AssemblyBlock direction="bottom" delay={0.82} onSnap={playBlockSnapSound}>

              <div className="rivals-block-inner p-3 sm:p-4 flex flex-col sm:flex-row gap-2 sm:gap-3">

                <motion.a

                  href={selectedProject.links.repo}

                  target="_blank"

                  rel="noopener noreferrer"

                  className="rivals-action-btn rivals-action-btn--outline w-full sm:flex-1"

                  whileHover={{ scale: 1.03 }}

                  whileTap={{ scale: 0.97 }}

                >

                  Ver Repositorio

                </motion.a>

                <motion.a

                  href={selectedProject.links.demo}

                  target="_blank"

                  rel="noopener noreferrer"

                  className="rivals-action-btn rivals-action-btn--gold w-full sm:flex-1"

                  whileHover={{ scale: 1.03 }}

                  whileTap={{ scale: 0.97 }}

                >

                  Visitar Sitio

                </motion.a>

              </div>

            </AssemblyBlock>

          </div>

        </div>

      </div>

    </motion.div>

  )

}


