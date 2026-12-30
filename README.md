# Eclipseven 🌙☀️

Una aplicación web privada y romántica para Salomé (Salo / Solecito / Salito) y Dani.

**Stack:** React + Vite + TypeScript + Tailwind CSS v4 + Supabase + Framer Motion

## Cómo ver los avances

1. Clona el repo:
   ```bash
   git clone https://github.com/cdanielesteban2-hue/Eclipseven.git
   cd Eclipseven
   ```

2. Instala dependencias:
   ```bash
   npm install
   ```

3. Crea el archivo de entorno:
   ```bash
   cp .env.example .env.local
   ```
   Rellena con tu proyecto de Supabase:
   ```
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```

4. Ejecuta el SQL de `supabase/migrations/001_initial.sql` en el SQL Editor de tu proyecto Supabase.

5. Crea los dos usuarios en **Authentication → Users**:
   - `cdanielesteban2@gmail.com` (tú)
   - `salomelaverde282@gmail.com` (Salo)

6. Arranca el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   Abre http://localhost:5173

## Estado actual (v0.1)

- [x] Estructura de carpetas limpia
- [x] Tema Sol / Luna (toggle)
- [x] Pantalla de espera controlada por `app_config.unlocked`
- [x] Login privado (solo los dos correos)
- [x] Contadores en vivo (23 oct + 30 dic)
- [ ] Carta de amor
- [ ] Línea de tiempo + diario compartido + fotos
- [ ] Spotify embed
- [ ] “Abre esto cuando…”
- [ ] Reacciones
- [ ] Panel admin para desbloquear

## Cómo desbloquear la app (cuando esté lista)

Desde el SQL Editor de Supabase:

```sql
update public.app_config
set unlocked = true, updated_at = now()
where id = 1;
```

## Estructura

```
src/
├── components/     # UI y secciones
├── hooks/          # useAuth, useTheme
├── lib/            # supabase client + utils
├── pages/
├── styles/
└── types/
```

Hecho con cariño para Solecito 💛
