import { useState, FormEvent } from 'react'
import { useAuth } from '../hooks/useAuth'

export default function AuthForm() {
  const { signIn, signUp } = useAuth()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setInfo(null)
    setBusy(true)

    if (mode === 'login') {
      const { error: err } = await signIn(email, password)
      if (err) setError(err.message)
    } else {
      const { error: err } = await signUp(email, password, displayName || undefined)
      if (err) setError(err.message)
      else setInfo('Cuenta creada. Revisa tu correo si pide confirmacion, o inicia sesion.')
    }
    setBusy(false)
  }

  return (
    <div className='glass p-6 md:p-8 max-w-sm w-full mx-auto'>
      <h2 className='font-display text-xl text-center text-eclipse-corona mb-6'>
        {mode === 'login' ? 'Entrar al eclipse' : 'Crear cuenta'}
      </h2>

      <form onSubmit={handleSubmit} className='space-y-4'>
        {mode === 'register' && (
          <input
            type='text'
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder='Nombre (Sol / Luna...)'
            className='w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-eclipse-gold/50'
          />
        )}
        <input
          type='email'
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder='correo@ejemplo.com'
          className='w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-eclipse-gold/50'
        />
        <input
          type='password'
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder='Contrasena (min. 6)'
          className='w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-eclipse-gold/50'
        />

        {error && <p className='text-red-400 text-sm'>{error}</p>}
        {info && <p className='text-emerald-400 text-sm'>{info}</p>}

        <button type='submit' disabled={busy} className='btn-primary w-full disabled:opacity-50'>
          {busy ? '...' : mode === 'login' ? 'Entrar' : 'Registrarme'}
        </button>
      </form>

      <button
        type='button'
        onClick={() => {
          setMode(mode === 'login' ? 'register' : 'login')
          setError(null)
          setInfo(null)
        }}
        className='mt-4 w-full text-sm text-white/50 hover:text-white underline'
      >
        {mode === 'login' ? 'No tienes cuenta? Registrate' : 'Ya tienes cuenta? Entra'}
      </button>
    </div>
  )
}
