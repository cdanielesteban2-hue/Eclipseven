import { useState } from 'react'

const REASONS = [
  { id: 1, emoji: '☀️', title: 'Tu luz', text: 'Solecito, cuando estas cerca todo se ilumina. Eres el Sol que hace que mi mundo tenga color.' },
  { id: 2, emoji: '🌙', title: 'Tu calma', text: 'Luna encuentra paz en ti. En los dias dificiles, tu voz es el ancla que me trae de vuelta.' },
  { id: 3, emoji: '💫', title: 'Six seven', text: 'Esos numeros que solo nosotros entendemos. Un codigo secreto de carino que cabe en dos silabas.' },
  { id: 4, emoji: '🖤', title: 'El eclipse', text: 'Cuando Sol y Luna se encuentran, el cielo cambia. Nosotros somos ese momento perfecto.' },
  { id: 5, emoji: '📅', title: '30 de diciembre', text: 'El dia en que el tiempo se detuvo para nosotros. Cada aniversario es un nuevo eclipse de amor.' },
  { id: 6, emoji: '💌', title: 'Tus mensajes', text: 'Aunque sea un hola o un sticker tonto, cada mensaje tuyo me hace sonreir como idiota.' },
  { id: 7, emoji: '🫶', title: 'Ser nosotros', text: 'No hace falta ser perfectos. Solo hace falta ser Sol y Luna, juntos, siempre.' },
]

export default function LoveLetter() {
  const [selected, setSelected] = useState<number | null>(null)
  const active = REASONS.find((r) => r.id === selected)

  return (
    <section className='glass p-6 md:p-8 max-w-2xl w-full mx-auto'>
      <div className='text-center mb-6'>
        <h2 className='font-display text-2xl md:text-3xl text-eclipse-corona mb-1'>
          Carta para Salome
        </h2>
        <p className='text-white/60 text-sm'>
          De Luna · con todo el corazon · 30 de diciembre
        </p>
      </div>

      <div className='prose prose-invert max-w-none mb-8 text-white/90 leading-relaxed font-body'>
        <p className='mb-3'>Hola Solecito, Salito, mi Sol…</p>
        <p className='mb-3'>
          Hoy celebramos otro ano de este eclipse particular: el tuyo y el mio.
          No hay corona solar mas brillante que tu sonrisa, ni noche mas bella
          que cuando estamos juntos.
        </p>
        <p className='mb-3'>
          Elegi una razon de la lista. Cada una es verdadera. Todas juntas son
          solo el principio de por que te quiero.
        </p>
        <p className='italic text-eclipse-gold/90'>— Luna (yo)</p>
      </div>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 mb-6'>
        {REASONS.map((r) => (
          <button
            key={r.id}
            type='button'
            onClick={() => setSelected(r.id === selected ? null : r.id)}
            className={
              selected === r.id
                ? 'flex flex-col items-center gap-1 p-3 rounded-xl border transition-all duration-200 bg-eclipse-gold/20 border-eclipse-gold text-eclipse-corona scale-105 shadow-lg shadow-eclipse-gold/20'
                : 'flex flex-col items-center gap-1 p-3 rounded-xl border transition-all duration-200 bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:border-white/25'
            }
          >
            <span className='text-2xl'>{r.emoji}</span>
            <span className='text-xs font-medium text-center leading-tight'>{r.title}</span>
          </button>
        ))}
      </div>

      {active && (
        <div
          className='p-5 rounded-xl bg-gradient-to-br from-eclipse-sun/15 to-eclipse-indigo/25 border border-eclipse-gold/30 animate-glow'
          role='region'
          aria-live='polite'
        >
          <div className='flex items-center gap-2 mb-2'>
            <span className='text-2xl'>{active.emoji}</span>
            <h3 className='font-display text-lg text-eclipse-corona'>{active.title}</h3>
          </div>
          <p className='text-white/90 leading-relaxed'>{active.text}</p>
        </div>
      )}

      {!active && (
        <p className='text-center text-white/40 text-sm'>Toca una razon para leerla</p>
      )}
    </section>
  )
}
