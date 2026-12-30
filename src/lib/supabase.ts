import { createClient } from '@supabase/supabase-js'
import type { Database } from '../types/database'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY. Crea un archivo .env.local'
  )
}

export const supabase = createClient<Database>(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder'
)

/** Correos autorizados (solo estos dos pueden entrar) */
export const ALLOWED_EMAILS = [
  'cdanielesteban2@gmail.com', // yo
  'salomelaverde282@gmail.com', // Salo
] as const

export type AllowedEmail = (typeof ALLOWED_EMAILS)[number]
