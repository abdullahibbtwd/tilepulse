import { motion } from 'framer-motion'
import { Trophy, TrendingUp, Hash } from 'lucide-react'
import { RoundHistory } from '../../store/gameStore'

type Props = {
  score: number
  history: RoundHistory[]
}

export function ScoreSummary({ score, history }: Props) {
  const totalRounds = history.length
  const wins = history.filter(r => r.result === 'win').length
  const losses = history.filter(r => r.result === 'loss').length
  const winRate = totalRounds > 0 ? Math.round((wins / totalRounds) * 100) : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="w-full max-w-sm flex flex-col gap-4"
    >
      <div className="flex flex-col items-center gap-1 py-6 rounded-2xl border border-yellow-500/30 bg-yellow-500/10">
        <Trophy className="w-8 h-8 text-yellow-400 mb-1" />
        <span className="text-white/50 text-xs uppercase tracking-widest">Final Score</span>
        <span className="text-6xl font-black text-yellow-400">{score}</span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="flex flex-col items-center gap-1 py-4 rounded-xl border border-white/10 bg-white/5">
          <Hash className="w-4 h-4 text-white/40" />
          <span className="text-white font-bold text-xl">{totalRounds}</span>
          <span className="text-white/40 text-[10px] uppercase tracking-wider">Rounds</span>
        </div>

        <div className="flex flex-col items-center gap-1 py-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <span className="text-emerald-400 font-bold text-xl">{wins}</span>
          <span className="text-white/40 text-[10px] uppercase tracking-wider">Wins</span>
        </div>

        <div className="flex flex-col items-center gap-1 py-4 rounded-xl border border-red-500/20 bg-red-500/5">
          <TrendingUp className="w-4 h-4 text-red-400 rotate-180" />
          <span className="text-red-400 font-bold text-xl">{losses}</span>
          <span className="text-white/40 text-[10px] uppercase tracking-wider">Losses</span>
        </div>
      </div>

      <div className="flex flex-col gap-2 px-4 py-3 rounded-xl border border-white/10 bg-white/5">
        <div className="flex justify-between text-sm">
          <span className="text-white/40">Win Rate</span>
          <span className="text-white font-bold">{winRate}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${winRate}%` }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-violet-500"
          />
        </div>
      </div>
    </motion.div>
  )
}
