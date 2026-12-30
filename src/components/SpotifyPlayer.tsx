import { useState, useEffect } from 'react'
import { Music, ExternalLink, Sun, Moon } from 'lucide-react'

interface SpotifyPlayerProps {
  playlistUrl?: string
}

const STORAGE_KEY = 'eclipseven_spotify_url'
const DEFAULT_PLAYLIST_URL = 'https://open.spotify.com/playlist/0gnuiCckA10W86a8kHggVV'
const FALLBACK_EMBED = 'https://open.spotify.com/embed/playlist/0gnuiCckA10W86a8kHggVV'

function getSpotifyEmbedUrl(input?: string): string {
  const source = input?.trim() || DEFAULT_PLAYLIST_URL
  if (source.includes('open.spotify.com/embed/')) return source

  const match = source.match(
    /open\.spotify\.com\/(?:intl-[a-z]{2}\/)?(playlist|track|album)\/([a-zA-Z0-9]+)/
  )
  if (match) {
    return `https://open.spotify.com/embed/${match[1]}/${match[2]}`
  }

  return FALLBACK_EMBED
}

export function SpotifyPlayer({ playlistUrl }: SpotifyPlayerProps) {
  const [enteredAudio, setEnteredAudio] = useState(false)
  const [customUrl, setCustomUrl] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) ?? playlistUrl ?? DEFAULT_PLAYLIST_URL
    } catch {
      return playlistUrl ?? DEFAULT_PLAYLIST_URL
    }
  })

  useEffect(() => {
    try {
      const valueToSave = customUrl.trim() || playlistUrl || DEFAULT_PLAYLIST_URL
      localStorage.setItem(STORAGE_KEY, valueToSave)
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }, [customUrl, playlistUrl])

  const embedSrc = getSpotifyEmbedUrl(customUrl || playlistUrl)

  return (
    <section
      translate="no"
      className="notranslate rounded-2xl border border-amber-400/25 bg-slate-900/75 p-5 text-amber-50 shadow-lg backdrop-blur"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Music className="h-5 w-5 text-amber-300" />
          <h2 className="text-lg font-medium">Música para el eclipse</h2>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-950/80 px-3 py-1 text-xs text-indigo-200">
          <Moon className="h-3.5 w-3.5 text-indigo-300" />
          <span>+</span>
          <Sun className="h-3.5 w-3.5 text-amber-300" />
        </span>
      </div>

      {!enteredAudio ? (
        <div className="rounded-xl border border-indigo-400/20 bg-indigo-950/40 p-5 text-center">
          <p className="mb-4 text-sm text-indigo-100/90">
            Los navegadores bloquean el audio automático; toca aquí para cargar la playlist.
          </p>
          <button
            type="button"
            onClick={() => setEnteredAudio(true)}
            className="rounded-full bg-amber-400/20 px-6 py-2.5 text-sm font-medium text-amber-100 ring-1 ring-amber-300/40 transition hover:bg-amber-400/30"
          >
            Entrar y activar música
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <iframe
            title="Spotify de Eclipseven"
            src={embedSrc}
            width="100%"
            height="152"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-xl border-0"
          />
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="url"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              placeholder="Pega aquí el link de su playlist o canción de Spotify"
              className="flex-1 rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-xs text-amber-50 outline-none focus:border-amber-400"
            />
            <a
              href={customUrl.trim() || playlistUrl || DEFAULT_PLAYLIST_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-amber-400/30 px-3 py-2 text-xs text-amber-200 hover:bg-amber-400/10"
            >
              Abrir Spotify <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}

      <p className="mt-3 text-xs text-indigo-200/75">
        Tip: si solo reproduce fragmentos, abre <strong>open.spotify.com</strong> en este mismo navegador e inicia sesión (en celular, usa Chrome/Safari y no el navegador interno de WhatsApp).
      </p>
    </section>
  )
}
