import { motion } from 'framer-motion'
import { ArrowRight, CircleX, Equal, PartyPopper } from 'lucide-react'
import { useEffect, useRef } from 'react'

type Props = {
  result: 'win' | 'loss' | 'draw'
  onContinue: () => void
}

export function ResultReveal({ result, onContinue }: Props) {
  const isWin = result === 'win'
  const isDraw = result === 'draw'
  const Icon = isWin ? PartyPopper : isDraw ? Equal : CircleX
  const hasContinuedRef = useRef(false)
  const buttonRef = useRef<HTMLButtonElement | null>(null)

  const handleContinue = () => {
    if (hasContinuedRef.current) return
    hasContinuedRef.current = true
    onContinue()
  }

  useEffect(() => {
    buttonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        handleContinue()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    const timer = window.setTimeout(() => {
      handleContinue()
    }, 2000)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex w-full max-w-md flex-col items-center gap-4 sm:gap-6 rounded-2xl sm:rounded-3xl border border-white/10 bg-white/5 px-5 py-5 sm:px-8 sm:py-7 text-center backdrop-blur-xl"
    >
      <Icon
        className={`h-10 w-10 sm:h-14 sm:w-14 ${isWin ? 'text-emerald-300' : isDraw ? 'text-cyan-300' : 'text-rose-300'}`}
        strokeWidth={2.2}
      />
      <div
        className={`
        text-2xl sm:text-3xl font-bold
        ${isWin ? 'text-emerald-200' : isDraw ? 'text-cyan-200' : 'text-rose-200'}
      `}
      >
        {isWin ? 'You Win!' : isDraw ? 'Draw!' : 'You Lose!'}
      </div>
      <motion.button
        ref={buttonRef}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleContinue}
        className="
          inline-flex items-center gap-2 px-5 py-2.5 sm:px-8 sm:py-3 rounded-xl sm:rounded-2xl text-sm sm:text-base font-bold text-cyan-50
          border border-cyan-200/50
          bg-gradient-to-r from-cyan-500/45 to-violet-400/45
          shadow-[0_0_20px_rgba(56,189,248,0.35)]
          hover:from-cyan-400/60 hover:to-violet-300/55
          transition-all duration-200
        "
      >
        Continue
        <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </motion.button>
    </motion.div>
  )
}
