export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      app_config: {
        Row: {
          id: number
          unlocked: boolean
          first_opened_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: number
          unlocked?: boolean
          first_opened_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: number
          unlocked?: boolean
          first_opened_at?: string | null
          updated_at?: string | null
        }
      }
      profiles: {
        Row: {
          id: string
          email: string | null
          display_name: string | null
          role: 'salome' | 'yo'
          avatar_url: string | null
          created_at: string | null
        }
        Insert: {
          id: string
          email?: string | null
          display_name?: string | null
          role: 'salome' | 'yo'
          avatar_url?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          email?: string | null
          display_name?: string | null
          role?: 'salome' | 'yo'
          avatar_url?: string | null
          created_at?: string | null
        }
      }
      diary_entries: {
        Row: {
          id: string
          month: string
          title: string | null
          content: string | null
          author_id: string | null
          media_urls: string[] | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          month: string
          title?: string | null
          content?: string | null
          author_id?: string | null
          media_urls?: string[] | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          month?: string
          title?: string | null
          content?: string | null
          author_id?: string | null
          media_urls?: string[] | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      open_when: {
        Row: {
          id: string
          title: string
          content: string
          is_opened: boolean | null
          opened_at: string | null
          created_by: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          title: string
          content: string
          is_opened?: boolean | null
          opened_at?: string | null
          created_by?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          title?: string
          content?: string
          is_opened?: boolean | null
          opened_at?: string | null
          created_by?: string | null
          created_at?: string | null
        }
      }
      reactions: {
        Row: {
          id: string
          from_user: string | null
          emoji: string
          message: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          from_user?: string | null
          emoji: string
          message?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          from_user?: string | null
          emoji?: string
          message?: string | null
          created_at?: string | null
        }
      }
    }
  }
}
