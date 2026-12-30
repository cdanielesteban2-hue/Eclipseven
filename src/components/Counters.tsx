import { useState, useEffect } from 'react'
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns'
import { DATES } from '../lib/utils'
import { Moon, Sun, Heart } from 'lucide-react'

function useLiveDiff(target: Date) {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const days = differenceInDays(now, target)
  const hours = differenceInHours(now, target) % 24
  const minutes = differenceInMinutes(now, target) % 60
  const seconds = differenceInSeconds(now, target) % 60

  return { days: Math.max(0, days), hours, minutes, seconds }
}

export function Counters() {
  const sinceTalk = useLiveDiff(DATES.firstTalk)
  const sinceCouple = useLiveDiff(DATES.becameCouple)
  const coupleStarted = new Date() >= DATES.becameCouple

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-card border border-soft rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <Moon className="w-4 h-4 text-indigo-400" />
          <span className="text-xs uppercase tracking-wider text-muted">
            Desde el primer mensaje
          </span>
        </div>
        <p className="text-sm text-muted mb-1">23 de octubre de 2026</p>
        <div className="flex gap-3 text-center mt-3">
          <TimeBlock value={sinceTalk.days} label="días" />
          <TimeBlock value={sinceTalk.hours} label="hrs" />
          <TimeBlock value={sinceTalk.minutes} label="min" />
          <TimeBlock value={sinceTalk.seconds} label="seg" />
        </div>
      </div>

      <div className="bg-card border border-soft rounded-2xl p-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-400/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="flex items-center gap-2 mb-3 relative">
          <Heart className="w-4 h-4 text-rose-400" fill="currentColor" />
          <span className="text-xs uppercase tracking-wider text-muted">
            Desde que somos novios
          </span>
        </div>
        <p className="text-sm text-muted mb-1">30 de diciembre de 2026</p>
        {coupleStarted ? (
          <div className="flex gap-3 text-center mt-3">
            <TimeBlock value={sinceCouple.days} label="días" accent />
            <TimeBlock value={sinceCouple.hours} label="hrs" accent />
            <TimeBlock value={sinceCouple.minutes} label="min" accent />
            <TimeBlock value={sinceCouple.seconds} label="seg" accent />
          </div>
        ) : (
          <p className="text-amber-300/80 text-sm mt-4 flex items-center gap-2">
            <Sun className="w-4 h-4" />
            Mañana empieza todo…
          </p>
        )}
      </div>
    </section>
  )
}

function TimeBlock({
  value,
  label,
  accent = false,
}: {
  value: number
  label: string
  accent?: boolean
}) {
  return (
    <div className="flex-1">
      <div
        className={`text-2xl font-light tabular-nums ${
          accent ? 'text-amber-300' : 'text-main'
        }`}
      >
        {String(value).padStart(2, '0')}
      </div>
      <div className="text-[10px] uppercase tracking-wider text-muted mt-0.5">
        {label}
      </div>
    </div>
  )
}
