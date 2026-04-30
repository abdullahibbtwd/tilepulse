import { Layers, RefreshCw, Trash2 } from 'lucide-react'

type Props = {
  drawCount: number
  discardCount: number
  reshuffleCount: number
}

export function DeckStatus({ drawCount, discardCount, reshuffleCount }: Props) {
  return (
    <div className="flex gap-3 text-xs text-cyan-100/80">
      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md">
        <Layers className="h-3.5 w-3.5" />
        <span>
          Draw: <strong className="text-cyan-100">{drawCount}</strong>
        </span>
      </div>
      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md">
        <Trash2 className="h-3.5 w-3.5" />
        <span>
          Discard: <strong className="text-cyan-100">{discardCount}</strong>
        </span>
      </div>
      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md">
        <RefreshCw className="h-3.5 w-3.5" />
        <span>
          Reshuffles: <strong className="text-cyan-100">{reshuffleCount}/3</strong>
        </span>
      </div>
    </div>
  )
}
