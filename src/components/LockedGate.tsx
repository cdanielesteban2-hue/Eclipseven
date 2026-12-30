import { useAuth } from '../hooks/useAuth'
import AuthForm from './AuthForm'
import AdminUnlock from './AdminUnlock'

export default function LockedGate() {
  const { user, isAdmin, signOut } = useAuth()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 stars">
      <div className="text-center mb-10 animate-float">
        <div className="relative inline-block mb-4">
          <span className="text-6xl md:text-7xl">🌑</span>
          <span className="absolute -right-2 -top-1 text-3xl opacity-80">✨</span>
        </div>
        <h1 className="font-display text-3xl md:text-5xl text-eclipse-corona mb-2">
          Eclipseven
        </h1>
        <p className="text-white/60 max-w-md mx-auto">
          El eclipse aún no comienza. Solo Sol y Luna pueden abrir el cielo
          cuando llegue el momento.
        </p>
        <p className="text-eclipse-gold/70 text-sm mt-2">30 de diciembre · six seven</p>
      </div>

      {!user ? (
        <AuthForm />
      ) : (
        <div className="space-y-6 w-full max-w-md">
          <div className="glass p-4 text-center text-sm text-white/70">
            Conectado como <strong className='text-white'>{user.email}</strong>
            <button
              type="button"
              onClick={() => signOut()}
              className="ml-3 underline text-white/50 hover:text-white"
            >
              Salir
            </button>
          </div>
          {isAdmin ? (
            <AdminUnlock />
          ) : (
            <div className="glass p-6 text-center text-white/60">
              <p>La app sigue bloqueada.</p>
              <p className="text-sm mt-1">Espera a que Luna abra el eclipse 🌑→☀️🌙</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
