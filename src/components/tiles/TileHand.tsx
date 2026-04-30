import { motion } from 'framer-motion'
import { Hand } from '../../domain/hand'
import { TileCard } from './TileCard'

type Props = {
  hand: Hand
  small?: boolean
  label?: string
}

export function TileHand({ hand, small = false, label }: Props) {
  return (
    <div className="flex flex-col items-center gap-3">
      {label && (
        <span className="text-xs text-cyan-200/70 uppercase tracking-[0.25em]">
          {label}
        </span>
      )}
      <div className="flex gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-lg">
        {hand.tiles.map((tile, index) => (
          <motion.div
            key={tile.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <TileCard tile={tile} small={small} />
          </motion.div>
        ))}
      </div>
      <div
        className={`
        font-bold text-cyan-100
        ${small ? 'text-sm' : 'text-2xl'}
      `}
      >
        Total: {hand.totalValue}
      </div>
    </div>
  )
}
