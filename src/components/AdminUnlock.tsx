import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useUnlocked } from '../hooks/useUnlocked'

export default function AdminUnlock() {
  const { user, isAdmin, loading: authLoading } = useAuth()
  const { unlocked, loading: unlockLoading, unlock, lock, refresh, error } =
    useUnlocked()
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  if (authLoading || unlockLoading) {
    return (
      <div className='glass p-6 text-center text-white/60'>
        Cargando panel…
      </div>
    )
  }

  if (!user) {
    return (
      <div className='glass p-6 text-center'>
        <p className='text-white/70'>
          Inicia sesión con la cuenta autorizada para gestionar el desbloqueo.
        </p>
      </div>
    )
  }

  if (!isAdmin) {
    return (
      <div className='glass p-6 text-center'>
        <p className='text-amber-300/90'>
          Tu cuenta ({user.email}) no tiene permisos de administrador.
        </p>
      </div>
    )
  }

  const handleUnlock = async () => {
    setBusy(true)
    setMessage(null)
    const { error: err } = await unlock()
    setBusy(false)
    if (err) setMessage(`Error: ${err.message}`)
    else setMessage('App desbloqueada. Sol y Luna ya pueden entrar.')
  }

  const handleLock = async () => {
    setBusy(true)
    setMessage(null)
    const { error: err } = await lock()
    setBusy(false)
    if (err) setMessage(`Error: ${err.message}`)
    else setMessage('App bloqueada de nuevo.')
  }

  return (
    <section className='glass p-6 md:p-8 max-w-md w-full mx-auto'>
      <h2 className='font-display text-xl text-eclipse-corona mb-1'>
        Panel de desbloqueo
      </h2>
      <p className='text-sm text-white/50 mb-5'>
        Solo visible para el admin · {user.email}
      </p>

      <div
        className={
          unlocked
            ? 'flex items-center justify-between p-4 rounded-xl mb-5 bg-emerald-500/15 border border-emerald-400/30'
            : 'flex items-center justify-between p-4 rounded-xl mb-5 bg-red-500/15 border border-red-400/30'
        }
      >
        <span className='font-medium'>
          Estado: {unlocked ? 'Desbloqueada' : 'Bloqueada'}
        </span>
        <button
          type='button'
          onClick={() => refresh()}
          className='text-xs text-white/50 hover:text-white underline'
        >
          refrescar
        </button>
      </div>

      {error && (
        <p className='text-red-400 text-sm mb-3'>Error de lectura: {error}</p>
      )}

      <div className='flex flex-col sm:flex-row gap-3'>
        <button
          type='button'
          disabled={busy || unlocked}
          onClick={handleUnlock}
          className='btn-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100'
        >
          {busy ? '…' : 'Desbloquear app'}
        </button>
        <button
          type='button'
          disabled={busy || !unlocked}
          onClick={handleLock}
          className='btn-secondary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100'
        >
          Volver a bloquear
        </button>
      </div>

      {message && (
        <p className='mt-4 text-sm text-center text-eclipse-corona' role='status'>
          {message}
        </p>
      )}
    </section>
  )
}
