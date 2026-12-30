import { useState } from 'react'
import { UnlockScreen } from './components/UnlockScreen'
import { Login } from './components/Login'
import { Counters } from './components/Counters'
import { SpotifyPlayer } from './components/SpotifyPlayer'
import { PhotoTimeline } from './components/PhotoTimeline'
import { useAuth } from './hooks/useAuth'
import { useTheme } from './hooks/useTheme'
import { Sun, Moon, LogOut, Heart } from 'lucide-react'
import { motion } from 'framer-motion'

function App() {
  const [unlocked, setUnlocked] = useState(false)
  const { user, loading: authLoading, signOut } = useAuth()
  const { toggle, isNight } = useTheme()

  if (!unlocked) {
    return <UnlockScreen onUnlocked={() => setUnlocked(true)} />
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-app">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        >
          <Sun className="w-10 h-10 text-amber-400/60" />
        </motion.div>
      </div>
    )
  }

  if (!user) {
    return <Login onSuccess={() => {}} />
  }

  return (
    <div className="min-h-screen bg-app text-main transition-colors duration-500">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-app/80 border-b border-soft">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-400" fill="currentColor" />
            <span className="font-light tracking-wide text-lg">Eclipseven</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggle}
              className="p-2 rounded-full hover:bg-accent-soft transition"
              title={isNight ? 'Cambiar a día (Sol)' : 'Cambiar a noche (Luna)'}
            >
              {isNight ? (
                <Sun className="w-5 h-5 text-amber-400" />
              ) : (
                <Moon className="w-5 h-5 text-indigo-500" />
              )}
            </button>

            <button
              onClick={signOut}
              className="p-2 rounded-full hover:bg-accent-soft transition text-muted"
              title="Salir"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-10">
        <section>
          <h1 className="text-2xl md:text-3xl font-light">
            Hola,{' '}
            <span className="accent">
              {user.email === 'salomelaverde282@gmail.com'
                ? 'Solecito'
                : 'Dani'}
            </span>
          </h1>
          <p className="text-muted mt-1 text-sm">
            Bienvenida a nuestro rinconcito 💛
          </p>
        </section>

        <Counters />

        <SpotifyPlayer playlistUrl="https://open.spotify.com/playlist/0gnuiCckA10W86a8kHggVV" />

        <PhotoTimeline />

        <section className="bg-card border border-soft rounded-2xl p-6 text-center text-muted">
          <p className="text-sm">
            Próximamente: Carta de amor · Abre esto cuando… · Reacciones
          </p>
          <p className="text-xs mt-2 opacity-60">
            Vamos construyendo esto juntos, paso a paso.
          </p>
        </section>
      </main>

      <footer className="text-center py-8 text-[11px] text-muted/50">
        67° de cariño · Hecho con 💛 para Salo
      </footer>
    </div>
  )
}

export default App
