import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Profile = {
  id: string
  email: string | null
  display_name: string | null
  role: 'admin' | 'user' | null
  created_at: string
}

export type AppConfig = {
  id: number
  unlocked: boolean
  updated_at: string
}
