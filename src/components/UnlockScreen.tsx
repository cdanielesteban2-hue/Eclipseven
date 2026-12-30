import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sun, Moon, Heart, RefreshCw } from 'lucide-react'
import { supabase } from '../lib/supabase'

interface Props {
  onUnlocked: () => void
}

interface AppConfigRow {
  unlocked: boolean
  first_opened_at: string | null
}

export function UnlockScreen({ onUnlocked }: Props) {
  const [status, setStatus] = useState<'loading' | 'locked' | 'unlocked'>('loading')
  const [checking, setChecking] = useState(false)

  const checkStatus = async () => {
    setChecking(true)
    try {
      const { data, error } = await supabase
        .from('app_config')
        .select('unlocked, first_opened_at')
        .eq('id', 1)
        .single()

      if (error) {
        console.error('Error checking unlock:', error)
        setStatus('locked')
        return
      }

      const config = data as AppConfigRow | null

      if (config?.unlocked) {
        // first_opened_at se actualiza después del login (requiere auth)
        setStatus('unlocked')
        onUnlocked()
      } else {
        setStatus('locked')
      }
    } catch (err) {
      console.error(err)
      setStatus('locked')
    } finally {
      setChecking(false)
    }
  }

  useEffect(() => {
    checkStatus()
  }, [])

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-950 via-slate-900 to-amber-950">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        >
          <Sun className="w-12 h-12 text-amber-300/50" />
        </motion.div>
      </div>
    )
  }

  if (status === 'unlocked') return null

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center
                    bg-gradient-to-br from-indigo-950 via-slate-900 to-amber-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-amber-200 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-md"
      >
        <div className="flex justify-center items-center gap-5 mb-10">
          <Moon className="w-11 h-11 text-indigo-300" strokeWidth={1.5} />
          <Heart className="w-8 h-8 text-rose-400 animate-pulse" fill="currentColor" />
          <Sun className="w-11 h-11 text-amber-300" strokeWidth={1.5} />
        </div>

        <h1 className="text-3xl md:text-4xl font-light text-amber-50 mb-5 tracking-wide">
          Hola, Solecito
        </h1>

        <p className="text-indigo-200/85 text-lg mb-10 leading-relaxed font-light">
          Esta es una pequeña esquina del universo<br />
          hecha solo para nosotros.<br /><br />
          Todavía no está lista para abrirse…<br />
          pero muy pronto lo estará.
        </p>

        <button
          onClick={checkStatus}
          disabled={checking}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full
                     bg-amber-500/15 border border-amber-400/30
                     text-amber-100 hover:bg-amber-500/25 hover:border-amber-400/50
                     transition-all duration-300 disabled:opacity-50
                     focus:outline-none focus:ring-2 focus:ring-amber-400/40"
        >
          {checking ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              Comprobando…
            </>
          ) : (
            '¿Ya puedo entrar?'
          )}
        </button>

        <p className="mt-12 text-[11px] text-indigo-400/50 tracking-widest">
          67° de paciencia · 6 de ilusión
        </p>
      </motion.div>
    </div>
  )
}
