import { create } from 'zustand'
import { GAME_CONFIG } from '../constants/gameConfig'

export type LeaderboardEntry = {
  name: string
  score: number
  date: string
}

type LeaderboardStore = {
  entries: LeaderboardEntry[]
  addEntry: (name: string, score: number) => void
  loadEntries: () => void
}

export const useLeaderboardStore = create<LeaderboardStore>((set, get) => ({
  entries: [],

  // Load from localStorage
  loadEntries: () => {
    const saved = localStorage.getItem('leaderboard')
    if (saved) {
      set({ entries: JSON.parse(saved) })
    }
  },

  // Add new score and keep top 5
  addEntry: (name, score) => {
    const normalizedName = name.trim()
    const newEntry: LeaderboardEntry = {
      name: normalizedName,
      score,
      date: new Date().toLocaleDateString(),
    }

    const updated = [
      ...get().entries.filter(entry => entry.name.toLowerCase() !== normalizedName.toLowerCase()),
      newEntry,
    ]
      .sort((a, b) => b.score - a.score)
      .slice(0, GAME_CONFIG.TOP_SCORES)

    localStorage.setItem('leaderboard', JSON.stringify(updated))
    set({ entries: updated })
  },
}))
