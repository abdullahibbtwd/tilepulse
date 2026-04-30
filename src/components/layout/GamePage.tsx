import { motion } from 'framer-motion'
import { useGame } from '../../hooks/useGame'
import { HandDisplay } from '../game/HandDisplay'
import { BettingControls } from '../game/BettingControls'
import { DeckStatus } from '../game/DeckStatus'
import { HandHistory } from '../game/HandHistory'
import { ResultReveal } from '../game/ResultReveal'
import { DoorOpen, Gem } from 'lucide-react'

export function GamePage() {
  const {
    currentHand,
    drawCount,
    discardCount,
    reshuffleCount,
    score,
    result,
    history,
    placeBet,
    nextRound,
    exitGame,
    isBetting,
    isReveal,
  } = useGame()

  if (!currentHand) return null

  return (
    <div className="relative h-screen overflow-hidden bg-[#070b1f]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(80,180,255,0.2),transparent_35%),radial-gradient(circle_at_85%_80%,rgba(165,120,255,0.2),transparent_40%)]" />
      <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col gap-4 px-3 py-3 sm:px-5 sm:py-4 md:gap-6 md:px-8 xl:px-12">
        {/* Top Bar */}
        <div className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center justify-between gap-2 md:justify-start">
            <button
              onClick={exitGame}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-cyan-200 hover:text-white transition-colors text-sm"
            >
              <DoorOpen className="h-4 w-4" />
              Exit
            </button>
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-cyan-100 font-black text-base sm:text-lg md:hidden">
              <Gem className="h-4 w-4 text-violet-300" />
              {score} pts
            </div>
          </div>

          <div className="flex w-full justify-center md:w-auto">
            <DeckStatus
              drawCount={drawCount}
              discardCount={discardCount}
              reshuffleCount={reshuffleCount}
            />
          </div>

          <div className="hidden md:inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-cyan-100 font-black text-lg">
            <Gem className="h-4 w-4 text-violet-300" />
            {score} pts
          </div>
        </div>

        {/* Main Content */}
        <div className="relative flex flex-1 flex-col items-center justify-center gap-4 overflow-hidden sm:gap-6 md:gap-8">
          {/* History */}
          <HandHistory history={history} />

          {/* Divider */}
          {history.length > 0 && <div className="w-full max-w-xs border-t border-white/10 sm:max-w-sm" />}

          {/* Current Hand */}
          <HandDisplay hand={currentHand} label="Current Hand" highlight />

          {/* Betting or Reveal */}
          {isBetting && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex w-full flex-col items-center gap-3 sm:gap-4"
            >
              <p className="px-2 text-center text-indigo-300 text-xs sm:text-sm">
                Will the next hand be higher or lower?
              </p>
              <BettingControls onBet={placeBet} />
            </motion.div>
          )}

          {isReveal && result && (
            <div className="absolute inset-0 z-20 flex items-center justify-center px-4">
              <ResultReveal result={result} onContinue={nextRound} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
