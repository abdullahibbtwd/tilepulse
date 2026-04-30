import { useGameStore } from './store/gameStore'
import { LandingPage } from './components/layout/LandingPage'
import { GamePage } from './components/layout/GamePage'
import { GameOverScreen } from './components/layout/GameOverScreen'

function App() {
  const status = useGameStore(s => s.status)

  return (
    <>
      {status === 'idle' && <LandingPage />}
      {(status === 'betting' || status === 'reveal') && <GamePage />}
      {status === 'gameover' && <GameOverScreen />}
    </> 
  )
}

export default App