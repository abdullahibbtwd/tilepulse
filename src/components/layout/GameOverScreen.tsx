import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, Home, RotateCcw, Save, TriangleAlert } from 'lucide-react'
import { useGame } from '../../hooks/useGame'
import { ScoreSummary } from '../game/ScoreSummary'

export function GameOverScreen() {
  const {
    score,
    history,
    startGame,
    exitGame,
    addEntry,
    entries,
    loadEntries,
    gameOverReason,
    gameOverTileName,
    gameOverTileValue,
  } = useGame()
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [hasStoredName, setHasStoredName] = useState(false)

  useEffect(() => {
    loadEntries()
    const storedName = localStorage.getItem('playerName')
    if (storedName?.trim()) {
      setName(storedName.trim())
      setHasStoredName(true)
    }
  }, [loadEntries])

  const existingBest = useMemo(() => {
    if (!name.trim()) return null
    const scores = entries
      .filter(entry => entry.name.toLowerCase() === name.trim().toLowerCase())
      .map(entry => entry.score)
    if (scores.length === 0) return null
    return Math.max(...scores)
  }, [entries, name])

  const shouldShowSave =
    !submitted && (!!name.trim() ? existingBest === null || score > existingBest : true)
  const isLowerOrEqualThanBest = existingBest !== null && score <= existingBest

  function handleSubmit() {
    if (!name.trim()) return
    const finalName = name.trim()
    addEntry(finalName, score)
    localStorage.setItem('playerName', finalName)
    setSubmitted(true)
  }

  const reasonText =
    gameOverReason === 'special_limit'
      ? `${gameOverTileName ?? 'A special tile'} reached ${gameOverTileValue}.`
      : gameOverReason === 'deck_ended'
        ? 'Deck ended after maximum reshuffles.'
        : 'Game ended.'

  return (
    <div className="relative min-h-screen bg-[#070b1f] flex flex-col items-center justify-center gap-6 p-6 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(80,180,255,0.15),transparent_35%),radial-gradient(circle_at_85%_80%,rgba(165,120,255,0.15),transparent_40%)]" />

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-black text-white relative z-10"
      >
        Game Over
      </motion.h1>

      <div className="relative z-10 w-full max-w-sm flex flex-col items-center gap-6">
        <div className="inline-flex w-full items-center gap-2 rounded-xl border border-amber-300/30 bg-amber-400/10 px-3 py-2 text-amber-200 text-xs sm:text-sm">
          <TriangleAlert className="h-4 w-4 shrink-0" />
          <span>{reasonText}</span>
        </div>

        <ScoreSummary score={score} history={history} />

        {name.trim() && (
          <div className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
            <p className="text-white/60">Player: <span className="text-white font-semibold">{name}</span></p>
            <p className="text-white/60">
              Highest: <span className="text-cyan-300 font-semibold">{existingBest ?? 'None yet'}</span>
            </p>
            <p className="text-white/60">
              Current: <span className="text-white font-semibold">{score}</span>
            </p>
          </div>
        )}

        {shouldShowSave ? (
          <div className="flex flex-col items-center gap-3 w-full">
            <p className="text-white/50 text-sm">
              {existingBest === null ? 'Save your score' : 'New high score! Update saved score'}
            </p>
            {!hasStoredName && (
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={e => setName(e.target.value)}
                className="
                  w-full px-4 py-3 rounded-xl
                  bg-white/10 text-white placeholder-white/30
                  border border-white/10 outline-none
                  focus:border-violet-500/50 transition-colors
                "
              />
            )}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSubmit}
              className="
                inline-flex w-full items-center justify-center gap-2 py-3 rounded-xl font-bold text-white
                border border-yellow-300/40 bg-yellow-500/80 hover:bg-yellow-400/90
                transition-colors duration-200
              "
            >
              <Save className="h-4 w-4" />
              {existingBest === null ? 'Save Score' : 'Save New High Score'}
            </motion.button>
          </div>
        ) : submitted ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 text-emerald-400 font-bold"
          >
            <CheckCircle2 className="h-4 w-4" />
            Score saved!
          </motion.p>
        ) : isLowerOrEqualThanBest ? (
          <p className="text-white/60 text-sm">
            Current score did not beat your saved high score.
          </p>
        ) : null}

        {name.trim() && hasStoredName && !submitted && (
          <button
            onClick={() => {
              setHasStoredName(false)
              setName('')
            }}
            className="text-xs text-cyan-300 hover:text-cyan-200 transition-colors"
          >
            Use different name
          </button>
        )}

        <div className="flex gap-4 w-full">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startGame}
            className="
              inline-flex flex-1 items-center justify-center gap-2 py-3 rounded-xl font-bold text-white
              border border-cyan-200/50
              bg-gradient-to-r from-cyan-500/45 to-violet-400/45
              hover:from-cyan-400/60 hover:to-violet-300/55
              transition-all duration-200
            "
          >
            <RotateCcw className="h-4 w-4" />
            Play Again
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={exitGame}
            className="
              inline-flex flex-1 items-center justify-center gap-2 py-3 rounded-xl font-bold text-white
              bg-white/10 hover:bg-white/20
              transition-colors duration-200
            "
          >
            <Home className="h-4 w-4" />
            Home
          </motion.button>
        </div>
      </div>
    </div>
  )
}
