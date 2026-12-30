import { useAuth } from './hooks/useAuth'
import { useUnlocked } from './hooks/useUnlocked'
import LockedGate from './components/LockedGate'
import HomePage from './pages/HomePage'

export default function App() {
  const { loading: authLoading } = useAuth()
  const { unlocked, loading: unlockLoading } = useUnlocked()

  if (authLoading || unlockLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center stars">
        <div className="text-center animate-pulse-slow">
          <span className="text-5xl">🌑</span>
          <p className="mt-3 text-white/50 text-sm">Alineando Sol y Luna…</p>
        </div>
      </div>
    )
  }

  if (!unlocked) {
    return <LockedGate />
  }

  return <HomePage />
}
