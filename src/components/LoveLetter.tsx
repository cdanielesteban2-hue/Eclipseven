import { useState } from 'react';
import { Heart, Sun, Moon } from 'lucide-react';

const REASONS = [
  'La calma que me da hablar contigo desde aquel 23 de octubre.',
  'Cómo iluminas cualquier plan, incluso cuando el día viene pesado.',
  'Tu forma de reírte y los detalles chiquitos que solo tú notas.',
  'Que este 30 de diciembre nos encuentre eligiendo lo mismo: nosotros.',
];

export function LoveLetter() {
  const [activeReason, setActiveReason] = useState(0);

  return (
    <section className="rounded-2xl border border-amber-400/25 bg-slate-900/75 p-6 text-amber-50 shadow-lg backdrop-blur">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-rose-400" />
          <h2 className="text-xl font-medium">Para Salo, Solecito y Salito</h2>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-amber-200/80">
          <Moon className="h-4 w-4 text-indigo-300" />
          <Sun className="h-4 w-4 text-amber-300" />
        </div>
      </div>

      <p className="mb-5 text-sm leading-relaxed text-indigo-100/90">
        Si algún día el cielo se nubla, acuérdate de esto: tú eres el sol que le da sentido a la órbita,
        y yo quiero seguir escribiendo cada mes contigo sin prisas, con risas reales y con este pedacito
        de internet guardado solo para los dos.
      </p>

      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wider text-amber-300/80">
          Cosas que me encantan de ti
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {REASONS.map((reason, idx) => (
            <button
              key={reason}
              type="button"
              onClick={() => setActiveReason(idx)}
              className={`rounded-xl border p-3 text-left text-sm transition ${
                activeReason === idx
                  ? 'border-amber-300/70 bg-amber-400/15 text-amber-50'
                  : 'border-slate-700/80 bg-slate-950/50 text-indigo-200/80 hover:border-slate-600'
              }`}
            >
              <span className="mr-2 text-xs text-amber-300">0{idx + 1}.</span>
              {reason}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
