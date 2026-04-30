import { motion } from 'framer-motion'
import { Hand } from '../../domain/hand'
import { TileHand } from '../tiles/TileHand'

type Props = {
  hand: Hand
  label?: string
  highlight?: boolean
}

export function HandDisplay({ hand, label, highlight = false }: Props) {
  return (
    <motion.div
      key={hand.totalValue}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`
        flex w-full max-w-2xl flex-col items-center gap-3 p-3 sm:p-4 rounded-3xl
        border transition-all duration-300
        ${highlight
          ? 'border-violet-500/40 bg-violet-500/5 shadow-lg shadow-violet-500/10'
          : 'border-white/10 bg-white/5'}
      `}
    >
      {label && (
        <span className="text-xs uppercase tracking-widest text-white/40 font-semibold">
          {label}
        </span>
      )}

      <TileHand hand={hand} />
    </motion.div>
  )
}
