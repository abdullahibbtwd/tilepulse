import { RoundHistory } from '../../store/gameStore'
import { TileHand } from '../tiles/TileHand'
import { ArrowDownRight, ArrowUpRight, Equal, History } from 'lucide-react'

type Props = {
  history: RoundHistory[]
}

export function HandHistory({ history }: Props) {
  if (history.length === 0) return null

  const last = history[history.length - 1]

  return (
    <div className="flex flex-col items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-lg">
      <span className="inline-flex items-center gap-2 text-xs text-cyan-200/75 uppercase tracking-[0.25em]">
        <History className="h-3.5 w-3.5" />
        Previous Hand
      </span>
      <div
        className={`
        inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold border
        ${last.result === 'win'
          ? 'bg-emerald-400/15 text-emerald-200 border-emerald-300/30'
          : last.result === 'loss'
            ? 'bg-rose-400/15 text-rose-200 border-rose-300/30'
            : 'bg-cyan-400/15 text-cyan-200 border-cyan-300/30'}
      `}
      >
        {last.result === 'win' ? (
          <ArrowUpRight className="h-3.5 w-3.5" />
        ) : last.result === 'draw' ? (
          <Equal className="h-3.5 w-3.5" />
        ) : (
          <ArrowDownRight className="h-3.5 w-3.5" />
        )}
        {last.result === 'win' ? 'Win' : last.result === 'draw' ? 'Draw' : 'Loss'} - Bet{' '}
        {last.bet}
      </div>
      <TileHand hand={last.hand} small />
    </div>
  )
}
