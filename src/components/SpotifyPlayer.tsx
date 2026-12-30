import { useState, useCallback, FormEvent } from 'react'

type SpotifyType = 'track' | 'album' | 'playlist' | 'episode' | 'show'

interface ParsedSpotify {
  type: SpotifyType
  id: string
  embedUrl: string
}

function parseSpotifyUrl(input: string): ParsedSpotify | null {
  const trimmed = input.trim()
  if (!trimmed) return null

  const uriMatch = trimmed.match(
    /^spotify:(track|album|playlist|episode|show):([a-zA-Z0-9]+)$/i
  )
  if (uriMatch) {
    const type = uriMatch[1].toLowerCase() as SpotifyType
    const id = uriMatch[2]
    return {
      type,
      id,
      embedUrl: `https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=0`,
    }
  }

  try {
    const url = new URL(trimmed)
    if (!url.hostname.includes('spotify.com')) return null

    const path = url.pathname.replace(/^\/intl-[a-z]{2}/i, '')
    const parts = path.split('/').filter(Boolean)
    if (parts.length < 2) return null

    const type = parts[0].toLowerCase()
    const id = parts[1].split('?')[0]

    if (
      !['track', 'album', 'playlist', 'episode', 'show'].includes(type) ||
      !/^[a-zA-Z0-9]+$/.test(id)
    ) {
      return null
    }

    return {
      type: type as SpotifyType,
      id,
      embedUrl: `https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=0`,
    }
  } catch {
    return null
  }
}

const DEFAULT_PLAYLIST =
  'https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO'

interface SpotifyPlayerProps {
  initialUrl?: string
  title?: string
}

export default function SpotifyPlayer({
  initialUrl = DEFAULT_PLAYLIST,
  title = 'Nuestra banda sonora',
}: SpotifyPlayerProps) {
  const [urlInput, setUrlInput] = useState(initialUrl)
  const [parsed, setParsed] = useState<ParsedSpotify | null>(() =>
    parseSpotifyUrl(initialUrl)
  )
  const [userActivated, setUserActivated] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault()
      const result = parseSpotifyUrl(urlInput)
      if (!result) {
        setError('URL o URI de Spotify no valida. Usa un link de track, album o playlist.')
        return
      }
      setError(null)
      setParsed(result)
      setUserActivated(false)
    },
    [urlInput]
  )

  return (
    <section className='glass p-6 md:p-8 max-w-xl w-full mx-auto'>
      <div className='flex items-center gap-3 mb-5'>
        <span className='text-3xl' aria-hidden>☀️</span>
        <div>
          <h2 className='font-display text-xl md:text-2xl text-eclipse-corona'>{title}</h2>
          <p className='text-sm text-white/60'>Sol y Luna · six seven</p>
        </div>
        <span className='text-3xl ml-auto' aria-hidden>🌙</span>
      </div>

      <form onSubmit={handleSubmit} className='flex flex-col sm:flex-row gap-2 mb-4'>
        <input
          type='url'
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder='Pega un link de Spotify (playlist, track, album)…'
          className='flex-1 px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-eclipse-gold/50'
        />
        <button type='submit' className='btn-secondary text-sm whitespace-nowrap'>
          Cargar
        </button>
      </form>

      {error && (
        <p className='text-red-400 text-sm mb-3' role='alert'>{error}</p>
      )}

      {!userActivated ? (
        <button
          type='button'
          onClick={() => setUserActivated(true)}
          className='w-full py-10 rounded-xl border border-dashed border-eclipse-gold/40 bg-gradient-to-br from-eclipse-sun/10 to-eclipse-indigo/20 hover:from-eclipse-sun/20 hover:to-eclipse-indigo/30 transition-all duration-300 group'
        >
          <div className='flex flex-col items-center gap-2'>
            <span className='text-4xl group-hover:scale-110 transition-transform'>▶</span>
            <span className='text-eclipse-corona font-medium'>Toca para activar el audio</span>
            <span className='text-xs text-white/50'>(requerido por el navegador)</span>
          </div>
        </button>
      ) : parsed ? (
        <div className='rounded-xl overflow-hidden shadow-lg shadow-black/40'>
          <iframe
            title={`Spotify ${parsed.type}`}
            src={parsed.embedUrl}
            width='100%'
            height={parsed.type === 'track' ? 152 : 352}
            allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
            loading='lazy'
            className='border-0'
          />
        </div>
      ) : null}
    </section>
  )
}
