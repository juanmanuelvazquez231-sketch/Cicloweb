# Supabase · Sala de Juegos

Todo lo necesario para que el catálogo salga de Supabase en vez de `js/games-config.js`.

## 1. Ejecutar el esquema

En Supabase: **SQL Editor → New query**.

1. Pega y ejecuta `supabase/001_schema.sql`.
   - Crea la tabla `public.games`.
   - Activa RLS y deja **solo lectura pública** (`select`) para `anon` y `authenticated`.
   - Añade el trigger de `updated_at` y el índice de orden.
2. Pega y ejecuta `supabase/002_seed_games.sql`.
   - Inserta los 15 juegos actuales.
   - Es idempotente (`on conflict do update`), puedes repetirlo.

## 2. Copiar credenciales

En **Project Settings → API Keys** copia:

- `Project URL` (en Project Settings → API / Data API)
- `Publishable key` (empieza por `sb_publishable_`) — en proyectos
  antiguos aparece como **anon public** (empieza por `eyJ...`).

Las dos sirven. **No** uses la `Secret key` ni la `service_role`.

Rellena `js/supabase-config.js`:

```js
window.SUPABASE_CONFIG = {
  url: "https://TU-PROYECTO.supabase.co",
  anonKey: "TU_ANON_KEY_PUBLICA",
  table: "games"
};
```

> La `anon key` es pública y puede ir en el frontend. **Nunca** pongas la
> `service_role` en el navegador.

## 3. Activar la carga remota

Ya está cableado en `index.html`: si `js/supabase-config.js` tiene `url` y
`anonKey`, el portal llama a `window.loadGamesFromSupabase()` y refresca el
catálogo. Si no hay claves o falla la red, sigue usando
`js/games-config.js` sin romperse. No tienes que añadir nada más.

## 4. Seguridad

- RLS activado.
- `anon` solo tiene `select`.
- Las altas/bajas/cambios del catálogo se hacen desde el panel de Supabase
  (o con `service_role` desde un backend), nunca desde el navegador.
- La CSP de `vercel.json` permite `connect-src https://*.supabase.co`.

## 5. Añadir o cambiar un juego

1. Edita `js/games-config.js` (fuente local).
2. Actualiza `supabase/002_seed_games.sql` (o inserta la fila desde el panel).
3. Si el juego es 2P, usa `jugadores: 2` / `jugadores = 2`.
4. Vuelve a ejecutar el seed si quieres mantener ambos catálogos iguales.
