import { motion } from 'framer-motion'
import { useGameStore } from '../../store/gameStore'
import { useLeaderboardStore } from '../../store/leaderboardStore'
import { useEffect } from 'react'
import { Medal, Play, Sparkles, Trophy } from 'lucide-react'

export function LandingPage() {
  const startGame = useGameStore(s => s.startGame)
  const { entries, loadEntries } = useLeaderboardStore()

  useEffect(() => {
    loadEntries()
  }, [loadEntries])

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070b1f] flex flex-col items-center justify-center gap-10 p-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(80,180,255,0.2),transparent_35%),radial-gradient(circle_at_80%_70%,rgba(165,120,255,0.18),transparent_40%)]" />

      {/* Logo & Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 text-center"
      >
        <div className="inline-flex items-center gap-2 text-2xl font-semibold uppercase tracking-[0.35em] text-cyan-300/80 ">
          <Sparkles className="h-5 w-5" />
          TilePulse
        </div>
      </motion.div>

      {/* Start Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={startGame}
        className="
          relative z-10 px-14 py-5 rounded-full font-black text-2xl
          text-slate-100 border border-cyan-200/60
          bg-gradient-to-r from-cyan-500/40 via-sky-400/35 to-violet-400/35
          shadow-[0_0_18px_rgba(56,189,248,0.55),0_0_36px_rgba(167,139,250,0.45),inset_0_0_24px_rgba(255,255,255,0.2)]
          backdrop-blur-md transition-all duration-200
        "
      >
        <span className="inline-flex items-center gap-2">
          <Play className="h-6 w-6" />
          New Game
        </span>
      </motion.button>

      {/* Leaderboard */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative z-10 w-full max-w-sm rounded-3xl p-6 border border-cyan-200/20 bg-white/10 backdrop-blur-xl shadow-[0_0_30px_rgba(45,212,191,0.15)]"
      >
        <div className="mb-4 text-center inline-flex w-full flex-col items-center">
          <h2 className="inline-flex items-center gap-2 text-white font-bold text-lg">
            <Trophy className="h-4 w-4 text-cyan-300" />
            Top Pulse
          </h2>
          <p className="text-cyan-200/75 text-xs uppercase tracking-[0.2em] mt-1">
            Leaderboard
          </p>
        </div>

        {entries.length === 0 ? (
          <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-6 text-center">
            <p className="text-indigo-200 text-sm">No scores yet. Be the first!</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {entries.map((entry, index) => (
              <div
                key={index}
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-gradient-to-r from-white/10 to-white/5 px-3 py-2.5 transition-all hover:from-cyan-300/20 hover:to-violet-300/20"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-sm font-bold text-cyan-100">
                    <Medal className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-white font-semibold text-sm leading-none">{entry.name}</p>
                    <p className="text-indigo-200/80 text-[11px] mt-1">{entry.date}</p>
                  </div>
                </div>
                <span className="font-black text-2xl leading-none bg-gradient-to-b from-cyan-200 to-cyan-400 bg-clip-text text-transparent">
                  {entry.score}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  )
}
