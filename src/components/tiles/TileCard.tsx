import { motion } from 'framer-motion'
import { Tile } from '../../domain/tiles'
import {
  Circle,
  Triangle,
  Square,
  Diamond,
  Pentagon,
  Hexagon,
  Sparkles,
  Octagon,
  Flame,
  Leaf,
  Star,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  ChevronUp,
  ChevronDown,
  Minus,
  LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Circle,
  Triangle,
  Square,
  Diamond,
  Pentagon,
  Hexagon,
  Sparkles,
  Octagon,
  Flame,
  Leaf,
  Star,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
}

const tileStyles: Record<
  string,
  {
    border: string
    bg: string
    iconColor: string
    valueColor: string
    labelColor: string
  }
> = {
  number: {
    border: 'border-slate-600/80',
    bg: 'bg-slate-800/70',
    iconColor: 'text-white',
    valueColor: 'text-white',
    labelColor: 'text-slate-400',
  },
  dragon: {
    border: 'border-red-500/45',
    bg: 'bg-red-500/10',
    iconColor: 'text-red-400',
    valueColor: 'text-red-200',
    labelColor: 'text-red-300/75',
  },
  wind: {
    border: 'border-cyan-500/45',
    bg: 'bg-cyan-500/10',
    iconColor: 'text-cyan-400',
    valueColor: 'text-cyan-200',
    labelColor: 'text-cyan-300/75',
  },
}

type Props = {
  tile: Tile
  small?: boolean
}

export function TileCard({ tile, small = false }: Props) {
  const Icon = iconMap[tile.iconName] ?? Star
  const isSpecial = tile.type !== 'number'
  const style = tileStyles[tile.type]
  const specialLabel = tile.type === 'dragon' ? 'DRAGON' : tile.type === 'wind' ? 'WIND' : ''
  const specialDelta = tile.currentValue - tile.baseValue
  const TrendIcon = specialDelta > 0 ? ChevronUp : specialDelta < 0 ? ChevronDown : Minus
  const trendClass =
    specialDelta > 0
      ? 'text-emerald-300 border-emerald-300/30 bg-emerald-400/10'
      : specialDelta < 0
        ? 'text-rose-300 border-rose-300/30 bg-rose-400/10'
        : 'text-slate-300 border-slate-300/30 bg-slate-400/10'
  const resolvedStyle =
    tile.type === 'dragon' && tile.iconName === 'Leaf'
      ? {
          ...style,
          iconColor: 'text-emerald-400',
        }
      : tile.type === 'dragon' && tile.iconName === 'Star'
        ? {
            ...style,
            iconColor: 'text-white',
            valueColor: 'text-white',
            labelColor: 'text-white/80',
            border: 'border-slate-300/50',
            bg: 'bg-slate-200/10',
          }
        : style

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`
        ${small ? 'w-14 h-20' : 'w-24 h-32'}
        ${resolvedStyle.bg} ${resolvedStyle.border}
        ${isSpecial ? 'border-2 rounded-xl' : 'border rounded-2xl'}
        ${isSpecial
          ? tile.type === 'dragon'
            ? 'bg-slate-900/80 shadow-[0_0_18px_rgba(239,68,68,0.18),inset_0_0_0_1px_rgba(255,255,255,0.06)]'
            : 'bg-slate-900/80 shadow-[0_0_18px_rgba(34,211,238,0.16),inset_0_0_0_1px_rgba(255,255,255,0.06)]'
          : 'shadow-[0_8px_22px_rgba(0,0,0,0.2)]'}
        flex flex-col items-center justify-center gap-1.5
        relative overflow-hidden
        select-none
      `}
    >
      {isSpecial && (
        <span
          className={`
          absolute top-2 left-2.5
          font-black leading-none
          ${small ? 'text-[10px]' : 'text-xs'}
          ${resolvedStyle.valueColor}
        `}
        >
          {tile.currentValue}
        </span>
      )}

      {isSpecial && !small && (
        <span className="absolute top-2 right-2 rounded-full border border-white/15 bg-white/10 px-1.5 py-0.5 text-[8px] font-bold tracking-wide text-white/80">
          {specialLabel}
        </span>
      )}

      {isSpecial && (
        <span
          className={`absolute ${small ? 'bottom-1 right-1 px-1 py-0 text-[7px]' : 'bottom-2 right-2 px-1.5 py-0.5 text-[8px]'} inline-flex items-center gap-0.5 rounded-full border font-bold ${trendClass}`}
          title={
            specialDelta > 0
              ? `+${specialDelta} from base`
              : specialDelta < 0
                ? `${specialDelta} from base`
                : 'No change from base'
          }
        >
          <TrendIcon className={small ? 'h-2 w-2' : 'h-2.5 w-2.5'} />
          {specialDelta > 0 ? `+${specialDelta}` : specialDelta}
        </span>
      )}

      <Icon
        className={`
        ${small ? 'w-5 h-5' : 'w-7 h-7'}
        ${resolvedStyle.iconColor}
      `}
      />

      {tile.type === 'number' ? (
        <span
          className={`
          font-black leading-none
          ${small ? 'text-sm' : 'text-2xl'}
          ${resolvedStyle.valueColor}
        `}
        >
          {tile.baseValue}
        </span>
      ) : (
        <span
          className={`
          font-semibold text-center leading-tight px-1
          ${small ? 'text-[8px]' : 'text-[10px]'}
          ${resolvedStyle.labelColor}
        `}
        >
          {small ? tile.name.split(' ')[0] : tile.name}
        </span>
      )}

      
    </motion.div>
  )
}
