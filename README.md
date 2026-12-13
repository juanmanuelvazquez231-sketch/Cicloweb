# Sala de Juegos

Portal arcade de minijuegos en HTML, CSS y JavaScript (sin frameworks). Listo para desplegar en Vercel y preparado para conectar un catálogo remoto con Supabase.

## Juegos incluidos

**Multijugador local (2 jugadores en el mismo dispositivo):**

- **Duelo Ion** (`games/duelo-ion/`): duelo de naves en una arena con balas que rebotan, obstáculos, mejoras y al mejor de cinco rondas.
- **Sumo Neon** (`games/sumo-neon/`): empuja a tu rival fuera de una plataforma que se encoge, con dash, peso y turbo.
- **Memoria Duelo** (`games/memoria/`): tablero de parejas por turnos; si aciertas repites y gana quien suma más.

**Un jugador:**

- **Nova Strike** (`games/nova-strike/`): shooter de oleadas con jefe final.
- **Disparo** (`games/disparo/`): shooter espacial con oleadas, enemigos y récord local.
- **Turbo Rush** (`games/turbo-rush/`): carreras arcade contra el cronómetro.
- **Neon Dash** (`games/neon-dash/`): runner de reflejos y obstáculos.
- **Moto Turbo** (`games/moto/`): runner de moto con saltos, obstáculos y distancia.
- **Snake** (`games/juego-ejemplo/`): clásico arcade.
- **Órbita** (`games/orbita/`): salta entre anillos y evita púas.
- **Cazaburbujas** (`games/cazaburbujas/`): revienta cadenas de color contra reloj.
- **Ladrillos** (`games/ladrillos/`): rompe ladrillos con rebotes y power-ups.
- **2048** (`games/2048/`): puzle de fichas deslizantes.

Los juegos marcados como "Próximamente" aparecen en el catálogo pero todavía no tienen partida completa. El filtro **2 jugadores** del portal muestra solo los duelos locales.

## Estructura

```text
.
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js              # render del catálogo, filtros, preview y stats
│   ├── games-config.js     # catálogo local (fuente por defecto)
│   └── supabase-config.js  # configuración opcional de Supabase
├── games/
│   ├── _shared/            # shell común de los juegos 2P (CSS + fullscreen/mute/touch)
│   ├── duelo-ion/
│   ├── sumo-neon/
│   ├── memoria/
│   ├── nova-strike/
│   ├── turbo-rush/
│   ├── neon-dash/
│   ├── ladrillos/
│   ├── 2048/
│   ├── disparo/
│   ├── moto/
│   ├── juego-ejemplo/      # Snake
│   ├── orbita/
│   └── cazaburbujas/
├── assets/                 # fotos reales con créditos
├── anotaciones/            # comentarios retirados del código, por archivo
└── vercel.json
```

## Ejecutar en local

Abre `index.html` en el navegador, o usa una extensión tipo Live Server.

## Desplegar en Vercel

1. Sube este repositorio a GitHub.
2. En Vercel, importa el repo como proyecto estático.
3. No hace falta comando de build ni directorio de salida especial.

Notas:
- `vercel.json` ya incluye `cleanUrls: true`.
- Las rutas de juegos en `js/games-config.js` son relativas (sin `/` inicial) para funcionar bien con `cleanUrls`.
- Las páginas de juego son autocontenidas y usan rutas relativas para volver al portal.

## Conectar Supabase (opcional)

El portal funciona 100% en modo local con `js/games-config.js`. Si quieres cargar el catálogo desde Supabase:

1. Crea un proyecto en [Supabase](https://supabase.com).
2. En el **SQL Editor**, ejecuta en orden los archivos de `/supabase`:
   - `001_schema.sql` — crea la tabla `games` con RLS de solo lectura.
   - `002_seed_games.sql` — inserta los 15 juegos del catálogo (idempotente).
3. Copia la URL del proyecto y la **anon key** (clave pública) desde Project Settings > API.
4. Rellena `js/supabase-config.js`:

```js
window.SUPABASE_CONFIG = {
  url: "https://TU-PROYECTO.supabase.co",
  anonKey: "TU_ANON_KEY_PUBLICA",
  table: "games"
};
```

5. Listo: `js/app.js` ya llama a `window.loadGamesFromSupabase()` al iniciar y refresca el catálogo automáticamente si hay claves.

Columnas de la tabla: `id`, `titulo`, `descripcion`, `categoria`, `ruta_html`, `estado`, `color`, `destacable`, `jugadores`, `orden`. Guía completa en `supabase/README.md`.

Importante:
- Usa solo la **anon/public key** en frontend. Nunca pongas la `service_role` key en este proyecto.
- La CSP de `vercel.json` ya permite conexiones a `https://*.supabase.co`.
- Si Supabase no responde o no está configurado, el portal usa automáticamente el catálogo local.

## Añadir un juego

1. Crea una carpeta en `games/mi-juego/` con su `index.html`.
2. Añade una entrada en `js/games-config.js` (usa `jugadores: 2` si es un duelo local; aparecerá con la etiqueta **2P** y en el filtro **2 jugadores**).
3. (Opcional) añade una vista previa SVG en `js/app.js` dentro de `PREVIEWS`. Los juegos 2P pueden reutilizar `games/_shared/arcade.css` y `games/_shared/shell.js`.

## Créditos de imágenes

Las fotos de ambiente arcade están en `assets/` y sus licencias en `assets/credits.json` (Wikimedia Commons: dominio público / CC BY / CC BY-SA según corresponda).
