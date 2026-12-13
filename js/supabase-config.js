/*
 * SUPABASE (preparado)
 * --------------------
 * 1. Crea un proyecto en https://supabase.com
 * 2. En Project Settings > API copia la URL y la anon key.
 * 3. Rellena los valores de abajo.
 * 4. Ejecuta los archivos de /supabase en el SQL Editor, en orden:
 *    001_schema.sql y 002_seed_games.sql
 *
 * Columnas de la tabla "games":
 *    id, titulo, descripcion, categoria, ruta_html, estado, color,
 *    destacable, jugadores, orden
 *
 * Si dejas los valores vacíos, la web usa el catálogo local de js/games-config.js.
 *
 * ¿Qué clave pegar?
 * - Proyectos nuevos: "Publishable key" (empieza por sb_publishable_).
 * - Proyectos antiguos: "anon public" (empieza por eyJ...).
 * Las dos son públicas y seguras en el navegador.
 * NUNCA pegues la "Secret key" ni la "service_role".
 */
window.SUPABASE_CONFIG = {
  url: "",          // ej: "https://xxxx.supabase.co"
  anonKey: "",      // publishable key (sb_publishable_...) o anon public (eyJ...)
  table: "games"    // nombre de la tabla
};

/*
 * Carga opcional desde Supabase.
 * - No rompe nada si no está configurado.
 * - Si hay datos, sustituye window.JUEGOS antes de que la app los pinte.
 *   (index.html ya la llama automáticamente si hay url + clave.)
 */
window.loadGamesFromSupabase = async function loadGamesFromSupabase() {
  var cfg = window.SUPABASE_CONFIG || {};
  var apiKey = cfg.anonKey || cfg.publishableKey || "";
  if (!cfg.url || !apiKey) return null;
  if (typeof fetch !== "function") return null;

  var endpoint = cfg.url.replace(/\/$/, "") + "/rest/v1/" + encodeURIComponent(cfg.table || "games") + "?select=*&order=orden.asc";
  try {
    var res = await fetch(endpoint, {
      headers: {
        apikey: apiKey,
        Authorization: "Bearer " + apiKey,
        Accept: "application/json"
      }
    });
    if (!res.ok) throw new Error("Supabase respondió " + res.status);
    var rows = await res.json();
    if (!Array.isArray(rows) || rows.length === 0) return null;

    // Mapea nombres de columna snake_case a los campos que usa la app.
    window.JUEGOS = rows.map(function (r) {
      return {
        id: r.id,
        titulo: r.titulo,
        descripcion: r.descripcion,
        categoria: r.categoria,
        rutaHtml: r.ruta_html || r.rutaHtml,
        estado: r.estado || "disponible",
        color: r.color || "#ff488b",
        destacable: r.destacable || r.descripcion || "",
        jugadores: r.jugadores || 1
      };
    });

    if (window.SalaDeJuegos && typeof window.SalaDeJuegos.refresh === "function") {
      window.SalaDeJuegos.refresh();
    }
    return window.JUEGOS;
  } catch (err) {
    console.warn("[Supabase] No se pudo cargar el catálogo remoto. Se usa el local.", err);
    return null;
  }
};
