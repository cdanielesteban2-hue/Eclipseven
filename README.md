# Eclipseven 🌙☀️

Una aplicación web privada y romántica para Salomé (Salo / Solecito / Salito) y Dani.

**Stack:** React + Vite + TypeScript + Tailwind CSS v4 + Supabase + Framer Motion

## Cómo ver los avances localmente

```bash
git clone https://github.com/cdanielesteban2-hue/Eclipseven.git
cd Eclipseven
npm install
cp .env.example .env.local
# Rellena VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY
npm run dev
```

Abre http://localhost:5173

## Deploy automático a InfinityFree

El repo tiene un workflow de GitHub Actions (`.github/workflows/deploy.yml`) que:

1. Construye la app al hacer push a `main` (o manualmente desde Actions)
2. Sube el contenido de `dist/` a InfinityFree por FTP

### Configuración necesaria (una sola vez)

1. En InfinityFree → **FTP Details** copia:
   - Host (normalmente `ftpupload.net`)
   - Username
   - Password

2. En el repo de GitHub → **Settings → Secrets and variables → Actions** crea estos secrets:

| Secret                    | Valor                          |
|---------------------------|--------------------------------|
| `FTP_SERVER`              | `ftpupload.net` (o el que te muestre InfinityFree) |
| `FTP_USERNAME`            | usuario FTP                    |
| `FTP_PASSWORD`            | contraseña FTP                 |
| `VITE_SUPABASE_URL`       | tu URL de Supabase             |
| `VITE_SUPABASE_ANON_KEY`  | tu anon key de Supabase        |

3. Haz un push a `main` o ve a la pestaña **Actions** y ejecuta el workflow **Build and Deploy Eclipseven** manualmente.

La carpeta de destino es `/htdocs/`.

### Supabase (obligatorio)

1. Crea un proyecto en [supabase.com](https://supabase.com).
2. En el SQL Editor ejecuta el contenido de `supabase/migrations/001_initial.sql`.
3. Crea los dos usuarios (Auth → Users) con los correos:
   - `cdanielesteban2@gmail.com`
   - `salomelaverde282@gmail.com`
4. (Opcional) Inserta perfiles en `profiles` con `role = 'yo'` o `'salome'`.
5. Para desbloquear la app:

```sql
update public.app_config
set unlocked = true, updated_at = now()
where id = 1;
```

## Estado actual (v0.1)

- [x] Estructura de carpetas limpia
- [x] Tema Sol / Luna (toggle)
- [x] Pantalla de espera controlada por `app_config.unlocked`
- [x] Login privado (solo los dos correos)
- [x] Contadores en vivo (23 oct + 30 dic)
- [x] Deploy automático a InfinityFree
- [ ] Carta de amor (componente listo, aún no montado)
- [ ] Línea de tiempo + diario compartido + fotos
- [ ] Spotify embed (componente listo, aún no montado)
- [ ] “Abre esto cuando…”
- [ ] Reacciones
- [ ] Panel admin para desbloquear

Hecho con cariño para Solecito 💛
