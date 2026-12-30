import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'

export function useUnlocked() {
  const [unlocked, setUnlocked] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchStatus = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { data, error: err } = await supabase
        .from('app_config')
        .select('unlocked')
        .eq('id', 1)
        .maybeSingle()

      if (err) {
        setUnlocked(false)
        setError(err.message)
      } else {
        setUnlocked(Boolean(data?.unlocked))
      }
    } catch (e) {
      setUnlocked(false)
      setError(e instanceof Error ? e.message : 'Error desconocido')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchStatus()
  }, [fetchStatus])

  const unlock = async () => {
    const { error: err } = await supabase
      .from('app_config')
      .update({ unlocked: true, updated_at: new Date().toISOString() })
      .eq('id', 1)
    if (err) return { error: err }
    setUnlocked(true)
    return { error: null }
  }

  const lock = async () => {
    const { error: err } = await supabase
      .from('app_config')
      .update({ unlocked: false, updated_at: new Date().toISOString() })
      .eq('id', 1)
    if (err) return { error: err }
    setUnlocked(false)
    return { error: null }
  }

  return { unlocked, loading, error, unlock, lock, refresh: fetchStatus }
}
