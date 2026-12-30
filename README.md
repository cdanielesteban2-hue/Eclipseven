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

El repo tiene un workflow de GitHub Actions (`.github/workflows/deploy-infinityfree.yml`) que:

1. Construye la app al hacer push a `main`
2. Sube el contenido de `dist/` a InfinityFree por FTP

### Configuración necesaria (una sola vez)

1. En InfinityFree ve a **FTP Details** y copia:
   - Host (FTP Server)
   - Username
   - Password

2. En el repo de GitHub → **Settings → Secrets and variables → Actions** crea estos secrets:

| Secret                    | Valor                          |
|---------------------------|--------------------------------|
| `FTP_SERVER`              | el host FTP                    |
| `FTP_USERNAME`            | usuario FTP                    |
| `FTP_PASSWORD`            | contraseña FTP                 |
| `VITE_SUPABASE_URL`       | tu URL de Supabase             |
| `VITE_SUPABASE_ANON_KEY`  | tu anon key de Supabase        |

3. Haz un push a `main` (o ve a la pestaña **Actions** y ejecuta el workflow manualmente).

La carpeta de destino por defecto es `/htdocs/`. Si tu cuenta usa otra ruta, edita `server-dir` en el workflow.

## Estado actual (v0.1)

- [x] Estructura de carpetas limpia
- [x] Tema Sol / Luna (toggle)
- [x] Pantalla de espera controlada por `app_config.unlocked`
- [x] Login privado (solo los dos correos)
- [x] Contadores en vivo (23 oct + 30 dic)
- [x] Deploy automático a InfinityFree
- [ ] Carta de amor
- [ ] Línea de tiempo + diario compartido + fotos
- [ ] Spotify embed
- [ ] “Abre esto cuando…”
- [ ] Reacciones
- [ ] Panel admin para desbloquear

## Cómo desbloquear la app

```sql
update public.app_config
set unlocked = true, updated_at = now()
where id = 1;
```

Hecho con cariño para Solecito 💛
