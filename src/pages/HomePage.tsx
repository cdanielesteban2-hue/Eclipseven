import { useAuth } from '../hooks/useAuth'
import SpotifyPlayer from '../components/SpotifyPlayer'
import LoveLetter from '../components/LoveLetter'
import AdminUnlock from '../components/AdminUnlock'

export default function HomePage() {
  const { user, isAdmin, signOut } = useAuth()

  return (
    <div className='min-h-screen stars'>
      <header className='sticky top-0 z-20 backdrop-blur-md bg-eclipse-dark/70 border-b border-white/5'>
        <div className='max-w-4xl mx-auto px-4 py-3 flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <span className='text-2xl'>☀️🌙</span>
            <span className='font-display text-lg text-eclipse-corona'>Eclipseven</span>
          </div>
          <div className='flex items-center gap-3 text-sm'>
            {user ? (
              <>
                <span className='text-white/50 hidden sm:inline'>{user.email}</span>
                <button
                  type='button'
                  onClick={() => signOut()}
                  className='text-white/60 hover:text-white underline'
                >
                  Salir
                </button>
              </>
            ) : (
              <span className='text-white/40'>Invitado</span>
            )}
          </div>
        </div>
      </header>

      <main className='max-w-4xl mx-auto px-4 py-10 space-y-12'>
        <section className='text-center animate-float'>
          <h1 className='font-display text-4xl md:text-6xl text-eclipse-corona mb-3'>
            Sol y Luna
          </h1>
          <p className='text-white/70 text-lg max-w-lg mx-auto'>
            El eclipse de Salome y Daniel.
            <br />
            <span className='text-eclipse-gold'>30 de diciembre</span>
            {' · '}
            <span className='italic'>six seven</span>
          </p>
          <div className='mt-6 flex justify-center gap-4 text-4xl'>
            <span title='Sol / Solecito / Salito'>☀️</span>
            <span className='text-2xl self-center text-white/30'>x</span>
            <span title='Luna / yo'>🌙</span>
          </div>
        </section>

        <LoveLetter />
        <SpotifyPlayer title='Nuestra playlist del eclipse' />

        {isAdmin && (
          <div className='pt-4 border-t border-white/10'>
            <AdminUnlock />
          </div>
        )}

        <footer className='text-center text-white/30 text-xs pb-8'>
          <p>Eclipseven · hecho con carino para Solecito</p>
          <p className='mt-1'>Aniversario · 30 de diciembre</p>
        </footer>
      </main>
    </div>
  )
}
