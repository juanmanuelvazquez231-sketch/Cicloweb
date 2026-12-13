window.SUPABASE_CONFIG = {
  url: "https://waaenswshdnorlltxcqb.supabase.co",
  anonKey: "sb_publishable_xikqmgzwLzVHs5Ng4tenWA_U24hVZUi",
  table: "games"
};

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
