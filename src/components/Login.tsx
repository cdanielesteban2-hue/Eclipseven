import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, Heart } from 'lucide-react'
import { supabase, ALLOWED_EMAILS } from '../lib/supabase'

interface Props {
  onSuccess: () => void
}

export function Login({ onSuccess }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const normalized = email.trim().toLowerCase()

    if (!ALLOWED_EMAILS.includes(normalized as any)) {
      setError('Este correo no tiene acceso a este lugar 💛')
      setLoading(false)
      return
    }

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: normalized,
      password,
    })

    if (authError) {
      setError('Correo o contraseña incorrectos')
      setLoading(false)
      return
    }

    onSuccess()
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6
                    bg-gradient-to-br from-indigo-950 via-slate-900 to-amber-950">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-10">
          <Heart className="w-10 h-10 text-rose-400 mx-auto mb-4" fill="currentColor" />
          <h1 className="text-2xl font-light text-amber-50 tracking-wide">
            Eclipseven
          </h1>
          <p className="text-indigo-300/70 text-sm mt-2">
            Solo nosotros dos
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs text-indigo-300/80 mb-1.5 ml-1">
              Correo
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400/60" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="tu correo"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10
                           text-amber-50 placeholder:text-indigo-400/40
                           focus:outline-none focus:ring-2 focus:ring-amber-400/30 focus:border-amber-400/40
                           transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-indigo-300/80 mb-1.5 ml-1">
              Contraseña
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400/60" />
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full pl-11 pr-12 py-3 rounded-xl bg-white/5 border border-white/10
                           text-amber-50 placeholder:text-indigo-400/40
                           focus:outline-none focus:ring-2 focus:ring-amber-400/30 focus:border-amber-400/40
                           transition"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-indigo-400/60 hover:text-indigo-300"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-rose-300/90 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-amber-500/20 border border-amber-400/30
                       text-amber-100 font-medium hover:bg-amber-500/30
                       transition disabled:opacity-50"
          >
            {loading ? 'Entrando…' : 'Entrar'}
          </button>
        </form>

        <p className="text-center text-[11px] text-indigo-400/40 mt-8">
          Este lugar es privado · Solo para Salo y Dani
        </p>
      </motion.div>
    </div>
  )
}
