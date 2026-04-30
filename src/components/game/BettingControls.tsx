import { motion } from 'framer-motion'
import { ArrowDown, ArrowUp } from 'lucide-react'

type Props = {
  onBet: (bet: 'higher' | 'lower') => void
  disabled?: boolean
}

export function BettingControls({ onBet, disabled = false }: Props) {
  return (
    <div className="flex gap-3 sm:gap-6 justify-center">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        disabled={disabled}
        onClick={() => onBet('higher')}
        className="
          inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-lg
          text-emerald-50 border border-emerald-200/50
          bg-gradient-to-r from-emerald-500/45 to-cyan-400/35
          shadow-[0_0_20px_rgba(16,185,129,0.35)]
          hover:from-emerald-400/60 hover:to-cyan-300/45
          disabled:opacity-50 transition-all duration-200
        "
      >
        <ArrowUp className="h-4 w-4 sm:h-5 sm:w-5" />
        Bet Higher
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        disabled={disabled}
        onClick={() => onBet('lower')}
        className="
          inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-lg
          text-rose-50 border border-rose-200/50
          bg-gradient-to-r from-rose-500/45 to-fuchsia-400/35
          shadow-[0_0_20px_rgba(244,63,94,0.35)]
          hover:from-rose-400/60 hover:to-fuchsia-300/45
          disabled:opacity-50 transition-all duration-200
        "
      >
        <ArrowDown className="h-4 w-4 sm:h-5 sm:w-5" />
        Bet Lower
      </motion.button>
    </div>
  )
}
