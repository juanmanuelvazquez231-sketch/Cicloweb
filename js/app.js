(function () {
  "use strict";

  var ALL = "Todos";
  var MULTI = "2 jugadores";
  var state = {
    category: ALL,
    query: "",
    activeId: null
  };

  var listEl = document.getElementById("lista-juegos");
  var filtersEl = document.getElementById("filtros");
  var searchEl = document.getElementById("buscador");
  var countEl = document.getElementById("resumen");
  var emptyEl = document.getElementById("vacio");
  var statJuegos = document.getElementById("stat-juegos");
  var statDisponibles = document.getElementById("stat-disponibles");

  var previewName = document.getElementById("preview-name");
  var previewTag = document.getElementById("preview-tag");
  var previewFact = document.getElementById("preview-fact");
  var previewScreen = document.getElementById("preview-screen");
  var previewDisc = document.getElementById("preview-disc");
  var previewCta = document.getElementById("preview-cta");
  var previewFrame = document.getElementById("preview-frame");

  function normalize(s) {
    return String(s || '')
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function byId(id) {
    for (var i = 0; i < JUEGOS.length; i++) {
      if (JUEGOS[i].id === id) return JUEGOS[i];
    }
    return JUEGOS[0];
  }

  function getCategories() {
    var cats = [ALL];
    if (JUEGOS.some(function (g) { return g.jugadores >= 2; })) cats.push(MULTI);
    JUEGOS.forEach(function (g) {
      if (cats.indexOf(g.categoria) === -1) cats.push(g.categoria);
    });
    return cats;
  }

  function filteredGames() {
    var q = normalize(state.query.trim());
    return JUEGOS.filter(function (g) {
      var okCat = state.category === ALL
        || (state.category === MULTI ? g.jugadores >= 2 : g.categoria === state.category);
      var okQuery = !q || normalize(g.titulo).indexOf(q) !== -1 || normalize(g.descripcion).indexOf(q) !== -1;
      return okCat && okQuery;
    });
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;");
  }

  function previewSnake() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Snake">' +
      '<defs><pattern id="g1" width="20" height="20" patternUnits="userSpaceOnUse">' +
      '<rect width="20" height="20" fill="#120a10"/><rect width="10" height="10" fill="#181016"/><rect x="10" y="10" width="10" height="10" fill="#181016"/></pattern></defs>' +
      '<rect width="400" height="300" fill="url(#g1)"/>' +
      '<rect x="80" y="190" width="20" height="20" rx="5" fill="#63e6c3" opacity="0.45"/>' +
      '<rect x="100" y="190" width="20" height="20" rx="5" fill="#63e6c3" opacity="0.58"/>' +
      '<rect x="120" y="190" width="20" height="20" rx="5" fill="#63e6c3" opacity="0.7"/>' +
      '<rect x="140" y="190" width="20" height="20" rx="5" fill="#63e6c3" opacity="0.8"/>' +
      '<rect x="160" y="190" width="20" height="20" rx="5" fill="#63e6c3" opacity="0.9"/>' +
      '<rect x="160" y="170" width="20" height="20" rx="5" fill="#63e6c3"/>' +
      '<rect x="160" y="150" width="20" height="20" rx="5" fill="#63e6c3"/>' +
      '<rect x="180" y="150" width="20" height="20" rx="5" fill="#63e6c3"/>' +
      '<rect x="200" y="150" width="20" height="20" rx="5" fill="#63e6c3"/>' +
      '<rect x="220" y="150" width="20" height="20" rx="6" fill="#7ff2d3"/>' +
      '<circle cx="227" cy="156" r="2.2" fill="#120a10"/><circle cx="227" cy="164" r="2.2" fill="#120a10"/>' +
      '<circle cx="280" cy="100" r="9" fill="#ff488b"/><circle cx="277" cy="97" r="3" fill="#ff8fb6" opacity="0.8"/>' +
      '<text x="24" y="44" font-family="Bricolage Grotesque, sans-serif" font-size="16" fill="#b8aab3">Puntos</text>' +
      '<text x="24" y="74" font-family="Bricolage Grotesque, sans-serif" font-size="34" font-weight="600" fill="#ffffff">128</text>' +
      '<text x="320" y="272" font-family="Bricolage Grotesque, sans-serif" font-size="13" fill="#b8aab3">WASD / flechas</text>' +
      '</svg>';
  }

  function previewOrbita() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Órbita">' +
      '<rect width="400" height="300" fill="#120a10"/>' +
      '<circle cx="200" cy="158" r="98" fill="none" stroke="#3a2231" stroke-width="1.5"/>' +
      '<circle cx="200" cy="158" r="62" fill="none" stroke="#3a2231" stroke-width="1.5"/>' +
      '<circle cx="200" cy="158" r="26" fill="#ff488b"/>' +
      '<circle cx="200" cy="158" r="10" fill="#120a10"/>' +
      '<circle cx="200" cy="60" r="8" fill="#f3edf1"/>' +
      '<circle cx="298" cy="158" r="7" fill="#f3edf1" opacity="0.9"/>' +
      '<circle cx="141" cy="214" r="6" fill="#f3edf1" opacity="0.75"/>' +
      '<path d="M200 60 A98 98 0 0 1 298 158" fill="none" stroke="#ff488b" stroke-width="2.5" stroke-linecap="round"/>' +
      '<polygon points="293,146 308,158 293,170" fill="#ff488b"/>' +
      '<text x="24" y="44" font-family="Bricolage Grotesque, sans-serif" font-size="16" fill="#b8aab3">Vuelta</text>' +
      '<text x="24" y="74" font-family="Bricolage Grotesque, sans-serif" font-size="34" font-weight="600" fill="#ffffff">7</text>' +
      '<text x="270" y="272" font-family="Bricolage Grotesque, sans-serif" font-size="13" fill="#b8aab3">Toca para saltar</text>' +
      '</svg>';
  }

  function previewBurbujas() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Cazaburbujas">' +
      '<rect width="400" height="300" fill="#120a10"/>' +
      '<circle cx="110" cy="210" r="28" fill="#c8f06a"/><circle cx="100" cy="200" r="8" fill="#e8f7a8" opacity="0.8"/>' +
      '<circle cx="170" cy="210" r="28" fill="#ff7ab0"/><circle cx="160" cy="200" r="8" fill="#ffb6d2" opacity="0.8"/>' +
      '<circle cx="230" cy="210" r="28" fill="#7ad6ff"/><circle cx="220" cy="200" r="8" fill="#c2ebff" opacity="0.8"/>' +
      '<circle cx="290" cy="210" r="28" fill="#c8f06a"/><circle cx="280" cy="200" r="8" fill="#e8f7a8" opacity="0.8"/>' +
      '<circle cx="140" cy="158" r="28" fill="#7ad6ff"/><circle cx="130" cy="148" r="8" fill="#c2ebff" opacity="0.8"/>' +
      '<circle cx="200" cy="158" r="28" fill="#c8f06a"/><circle cx="190" cy="148" r="8" fill="#e8f7a8" opacity="0.8"/>' +
      '<circle cx="260" cy="158" r="28" fill="#ff7ab0"/><circle cx="250" cy="148" r="8" fill="#ffb6d2" opacity="0.8"/>' +
      '<circle cx="170" cy="106" r="28" fill="#ff7ab0"/><circle cx="160" cy="96" r="8" fill="#ffb6d2" opacity="0.8"/>' +
      '<circle cx="230" cy="106" r="28" fill="#7ad6ff"/><circle cx="220" cy="96" r="8" fill="#c2ebff" opacity="0.8"/>' +
      '<circle cx="200" cy="54" r="28" fill="#c8f06a" opacity="0.95"/><circle cx="190" cy="44" r="8" fill="#e8f7a8" opacity="0.8"/>' +
      '<path d="M200 286 L200 108" stroke="#ffffff" stroke-width="2" stroke-dasharray="5 6" opacity="0.35"/>' +
      '<circle cx="200" cy="280" r="16" fill="#c8f06a"/>' +
      '<text x="24" y="44" font-family="Bricolage Grotesque, sans-serif" font-size="16" fill="#b8aab3">Combo</text>' +
      '<text x="24" y="74" font-family="Bricolage Grotesque, sans-serif" font-size="34" font-weight="600" fill="#ffffff">x4</text>' +
      '</svg>';
  }

  function previewMemoria() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Memoria">' +
      '<rect width="400" height="300" fill="#120a10"/>' +
      '<g font-family="Bricolage Grotesque, sans-serif" font-weight="600">' +
      '<rect x="52" y="58" width="66" height="86" rx="6" fill="#3a1230"/><text x="85" y="112" font-size="28" fill="#f3edf1" text-anchor="middle">?</text>' +
      '<rect x="128" y="58" width="66" height="86" rx="6" fill="#f0e8ed"/><circle cx="161" cy="101" r="16" fill="#ff488b"/><circle cx="161" cy="101" r="6" fill="#f0e8ed"/>' +
      '<rect x="204" y="58" width="66" height="86" rx="6" fill="#3a1230"/><text x="237" y="112" font-size="28" fill="#f3edf1" text-anchor="middle">?</text>' +
      '<rect x="280" y="58" width="66" height="86" rx="6" fill="#3a1230"/><text x="313" y="112" font-size="28" fill="#f3edf1" text-anchor="middle">?</text>' +
      '<rect x="52" y="154" width="66" height="86" rx="6" fill="#3a1230"/><text x="85" y="208" font-size="28" fill="#f3edf1" text-anchor="middle">?</text>' +
      '<rect x="128" y="154" width="66" height="86" rx="6" fill="#3a1230"/><text x="161" y="208" font-size="28" fill="#f3edf1" text-anchor="middle">?</text>' +
      '<rect x="204" y="154" width="66" height="86" rx="6" fill="#f0e8ed"/><circle cx="237" cy="197" r="16" fill="#ff488b"/><circle cx="237" cy="197" r="6" fill="#f0e8ed"/>' +
      '<rect x="280" y="154" width="66" height="86" rx="6" fill="#3a1230"/><text x="313" y="208" font-size="28" fill="#f3edf1" text-anchor="middle">?</text>' +
      '</g>' +
      '<text x="24" y="282" font-family="Bricolage Grotesque, sans-serif" font-size="13" fill="#b8aab3">Duelo de parejas</text>' +
      '</svg>';
  }

  function previewReflejos() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Reflejos">' +
      '<rect width="400" height="300" fill="#120a10"/>' +
      '<circle cx="200" cy="155" r="92" fill="#2a1824"/>' +
      '<circle cx="200" cy="155" r="92" fill="none" stroke="#5a3a4f" stroke-width="2"/>' +
      '<circle cx="200" cy="155" r="68" fill="#c8f06a"/>' +
      '<text x="200" y="148" font-family="Bricolage Grotesque, sans-serif" font-size="24" font-weight="600" fill="#120a10" text-anchor="middle">¡YA!</text>' +
      '<text x="200" y="178" font-family="Bricolage Grotesque, sans-serif" font-size="18" fill="#243010" text-anchor="middle">214 ms</text>' +
      '<text x="24" y="44" font-family="Bricolage Grotesque, sans-serif" font-size="16" fill="#b8aab3">Mejor tiempo</text>' +
      '<text x="24" y="74" font-family="Bricolage Grotesque, sans-serif" font-size="34" font-weight="600" fill="#ffffff">198 ms</text>' +
      '</svg>';
  }

  function previewApilador() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Apilador">' +
      '<rect width="400" height="300" fill="#120a10"/>' +
      '<rect x="110" y="232" width="180" height="28" rx="4" fill="#3a1230"/>' +
      '<rect x="120" y="200" width="160" height="28" rx="4" fill="#5a1842"/>' +
      '<rect x="130" y="168" width="140" height="28" rx="4" fill="#7a2458"/>' +
      '<rect x="140" y="136" width="120" height="28" rx="4" fill="#a03070"/>' +
      '<rect x="150" y="104" width="100" height="28" rx="4" fill="#c83d86"/>' +
      '<rect x="72" y="72" width="100" height="28" rx="4" fill="#ff6aa8"/>' +
      '<line x1="72" y1="68" x2="172" y2="68" stroke="#ff6aa8" stroke-width="1.5" opacity="0.5"/>' +
      '<text x="24" y="44" font-family="Bricolage Grotesque, sans-serif" font-size="16" fill="#b8aab3">Altura</text>' +
      '<text x="24" y="74" font-family="Bricolage Grotesque, sans-serif" font-size="34" font-weight="600" fill="#ffffff">12</text>' +
      '</svg>';
  }

  function previewDisparo() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Disparo">' +
      '<rect width="400" height="300" fill="#0a0914"/>' +
      '<g fill="#ffffff" opacity="0.55">' +
      '<rect x="30" y="30" width="2" height="4"/><rect x="90" y="80" width="2" height="4"/><rect x="160" y="40" width="2" height="4"/>' +
      '<rect x="240" y="70" width="2" height="4"/><rect x="320" y="35" width="2" height="4"/><rect x="360" y="110" width="2" height="4"/>' +
      '<rect x="60" y="150" width="2" height="4"/><rect x="280" y="160" width="2" height="4"/>' +
      '</g>' +
      '<polygon points="200,210 222,258 210,250 200,262 190,250 178,258" fill="#35e0c8"/>' +
      '<polygon points="200,228 208,250 192,250" fill="#0a0914"/>' +
      '<rect x="174" y="248" width="8" height="6" fill="#ff4d8d"/><rect x="218" y="248" width="8" height="6" fill="#ff4d8d"/>' +
      '<rect x="197" y="170" width="6" height="18" rx="2" fill="#ffd166"/>' +
      '<rect x="197" y="132" width="6" height="18" rx="2" fill="#ffd166" opacity="0.7"/>' +
      '<path d="M120 90 L140 130 L120 122 L100 130 Z" fill="#ff4d8d"/>' +
      '<path d="M280 70 L300 110 L280 102 L260 110 Z" fill="#35e0c8"/>' +
      '<rect x="186" y="58" width="28" height="28" fill="#a78bff"/>' +
      '<rect x="194" y="66" width="12" height="12" fill="#120a1a"/>' +
      '<circle cx="300" cy="200" r="5" fill="#ff7aa8"/><circle cx="120" cy="180" r="5" fill="#ff7aa8"/>' +
      '<text x="24" y="44" font-family="Chakra Petch, sans-serif" font-size="14" fill="#b7b1da">Puntos</text>' +
      '<text x="24" y="72" font-family="Chakra Petch, sans-serif" font-size="34" font-weight="700" fill="#ffffff">240</text>' +
      '<text x="300" y="278" font-family="Chakra Petch, sans-serif" font-size="12" fill="#b7b1da">Oleada 3</text>' +
      '</svg>';
  }

  function previewMoto() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Moto Turbo">' +
      '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#100d24"/><stop offset="100%" stop-color="#2a1630"/></linearGradient></defs>' +
      '<rect width="400" height="300" fill="url(#sky)"/>' +
      '<circle cx="320" cy="70" r="28" fill="#ff4d8d"/><circle cx="332" cy="62" r="22" fill="#1a1024"/>' +
      '<rect x="20" y="150" width="50" height="90" fill="#1a1733"/><rect x="80" y="130" width="60" height="110" fill="#15122a"/>' +
      '<rect x="260" y="140" width="55" height="100" fill="#15122a"/><rect x="330" y="155" width="70" height="85" fill="#1a1733"/>' +
      '<rect x="0" y="240" width="400" height="60" fill="#1b1830"/><rect x="0" y="240" width="400" height="4" fill="#35e0c8"/>' +
      '<rect x="20" y="265" width="40" height="5" fill="#ffd166"/><rect x="100" y="265" width="40" height="5" fill="#ffd166"/><rect x="180" y="265" width="40" height="5" fill="#ffd166"/><rect x="260" y="265" width="40" height="5" fill="#ffd166"/><rect x="340" y="265" width="40" height="5" fill="#ffd166"/>' +
      '<path d="M250 240 L268 204 L286 240 Z" fill="#ff7a3d"/><rect x="256" y="224" width="24" height="5" fill="#f4f2ff"/>' +
      '<rect x="118" y="200" width="54" height="20" rx="5" fill="#35e0c8"/><rect x="138" y="188" width="24" height="16" rx="4" fill="#ff4d8d"/>' +
      '<rect x="146" y="166" width="10" height="22" fill="#f4f2ff"/><circle cx="151" cy="160" r="7" fill="#f4f2ff"/><rect x="153" y="157" width="6" height="4" fill="#ffd166"/>' +
      '<circle cx="128" cy="226" r="12" fill="#16132a" stroke="#b7b1da" stroke-width="2"/><circle cx="170" cy="226" r="12" fill="#16132a" stroke="#b7b1da" stroke-width="2"/>' +
      '<text x="24" y="44" font-family="Chakra Petch, sans-serif" font-size="14" fill="#b7b1da">Distancia</text>' +
      '<text x="24" y="72" font-family="Chakra Petch, sans-serif" font-size="34" font-weight="700" fill="#ffffff">320 m</text>' +
      '</svg>';
  }

  function previewNova() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Nova Strike">' +
      '<rect width="400" height="300" fill="#07061a"/>' +
      '<g fill="#ffffff" opacity="0.6"><rect x="40" y="30" width="2" height="4"/><rect x="120" y="90" width="2" height="4"/><rect x="220" y="40" width="2" height="4"/><rect x="320" y="70" width="2" height="4"/><rect x="360" y="140" width="2" height="4"/><rect x="70" y="170" width="2" height="4"/></g>' +
      '<polygon points="200,70 240,120 200,108 160,120" fill="#7c5cff"/><rect x="186" y="108" width="28" height="10" fill="#a78bff"/>' +
      '<rect x="196" y="150" width="8" height="26" rx="3" fill="#35e0c8"/><rect x="196" y="190" width="8" height="26" rx="3" fill="#35e0c8" opacity="0.7"/>' +
      '<polygon points="200,230 224,278 200,266 176,278" fill="#35e0c8"/><rect x="170" y="268" width="10" height="8" fill="#ff4d8d"/><rect x="220" y="268" width="10" height="8" fill="#ff4d8d"/>' +
      '<text x="24" y="44" font-family="Chakra Petch, sans-serif" font-size="14" fill="#b7b1da">Oleada</text>' +
      '<text x="24" y="72" font-family="Chakra Petch, sans-serif" font-size="34" font-weight="700" fill="#ffffff">2</text>' +
      '<text x="300" y="278" font-family="Chakra Petch, sans-serif" font-size="12" fill="#b7b1da">Nova Strike</text>' +
      '</svg>';
  }

  function previewTurbo() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Turbo Rush">' +
      '<defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#100d24"/><stop offset="100%" stop-color="#2a1630"/></linearGradient></defs>' +
      '<rect width="400" height="300" fill="url(#sky2)"/>' +
      '<circle cx="310" cy="74" r="26" fill="#ffb020"/><circle cx="322" cy="66" r="20" fill="#1a1024"/>' +
      '<polygon points="200,130 360,300 40,300" fill="#1b1830"/>' +
      '<polygon points="200,130 232,300 168,300" fill="#2a2648"/>' +
      '<line x1="200" y1="140" x2="200" y2="300" stroke="#ffd166" stroke-width="4" stroke-dasharray="14 12"/>' +
      '<rect x="168" y="210" width="64" height="52" rx="8" fill="#35e0c8"/><rect x="176" y="218" width="48" height="16" rx="4" fill="#0a0914"/>' +
      '<rect x="172" y="254" width="12" height="6" fill="#ffd166"/><rect x="216" y="254" width="12" height="6" fill="#ffd166"/>' +
      '<rect x="120" y="150" width="34" height="28" rx="5" fill="#ff4d8d"/>' +
      '<text x="24" y="44" font-family="Chakra Petch, sans-serif" font-size="14" fill="#b7b1da">Velocidad</text>' +
      '<text x="24" y="72" font-family="Chakra Petch, sans-serif" font-size="34" font-weight="700" fill="#ffffff">180</text>' +
      '</svg>';
  }

  function previewLadrillos() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Ladrillos">' +
      '<rect width="400" height="300" fill="#0a0914"/>' +
      '<g>' +
      '<rect x="40" y="60" width="52" height="20" rx="4" fill="#ff4d8d"/><rect x="98" y="60" width="52" height="20" rx="4" fill="#ff8a3d"/><rect x="156" y="60" width="52" height="20" rx="4" fill="#ffd166"/><rect x="214" y="60" width="52" height="20" rx="4" fill="#63e6c3"/><rect x="272" y="60" width="52" height="20" rx="4" fill="#35e0c8"/>' +
      '<rect x="40" y="86" width="52" height="20" rx="4" fill="#7c5cff"/><rect x="98" y="86" width="52" height="20" rx="4" fill="#ff4d8d"/><rect x="156" y="86" width="52" height="20" rx="4" fill="#ff8a3d"/><rect x="214" y="86" width="52" height="20" rx="4" fill="#ffd166"/><rect x="272" y="86" width="52" height="20" rx="4" fill="#63e6c3"/>' +
      '<rect x="98" y="112" width="52" height="20" rx="4" fill="#7c5cff" opacity="0.35"/><rect x="214" y="112" width="52" height="20" rx="4" fill="#35e0c8" opacity="0.35"/>' +
      '</g>' +
      '<circle cx="220" cy="185" r="9" fill="#f4f2ff"/>' +
      '<path d="M220 194 L244 250" stroke="rgba(244,242,255,0.25)" stroke-width="2" stroke-dasharray="5 5"/>' +
      '<rect x="164" y="252" width="92" height="16" rx="8" fill="#35e0c8"/>' +
      '<text x="24" y="280" font-family="Chakra Petch, sans-serif" font-size="12" fill="#b7b1da">Rompe todos</text>' +
      '</svg>';
  }

  function preview2048() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de 2048">' +
      '<rect width="400" height="300" fill="#0a0914"/>' +
      '<rect x="70" y="40" width="260" height="220" rx="10" fill="#16132a"/>' +
      '<g font-family="Chakra Petch, sans-serif" font-weight="700" text-anchor="middle">' +
      '<rect x="86" y="56" width="52" height="52" rx="8" fill="#2a2648"/><text x="112" y="90" font-size="20" fill="#b7b1da">2</text>' +
      '<rect x="146" y="56" width="52" height="52" rx="8" fill="#3a355f"/><text x="172" y="90" font-size="20" fill="#f4f2ff">4</text>' +
      '<rect x="206" y="56" width="52" height="52" rx="8" fill="#ff8a3d"/><text x="232" y="90" font-size="20" fill="#140b06">16</text>' +
      '<rect x="266" y="56" width="52" height="52" rx="8" fill="#2a2648"/>' +
      '<rect x="86" y="116" width="52" height="52" rx="8" fill="#3a355f"/><text x="112" y="150" font-size="20" fill="#f4f2ff">8</text>' +
      '<rect x="146" y="116" width="52" height="52" rx="8" fill="#ffd166"/><text x="172" y="150" font-size="20" fill="#140b06">32</text>' +
      '<rect x="206" y="116" width="52" height="52" rx="8" fill="#ff4d8d"/><text x="232" y="150" font-size="18" fill="#140810">128</text>' +
      '<rect x="266" y="116" width="52" height="52" rx="8" fill="#2a2648"/><text x="292" y="150" font-size="20" fill="#b7b1da">2</text>' +
      '<rect x="86" y="176" width="52" height="52" rx="8" fill="#2a2648"/>' +
      '<rect x="146" y="176" width="52" height="52" rx="8" fill="#35e0c8"/><text x="172" y="210" font-size="20" fill="#081412">64</text>' +
      '<rect x="206" y="176" width="52" height="52" rx="8" fill="#7c5cff"/><text x="232" y="210" font-size="18" fill="#f4f2ff">256</text>' +
      '<rect x="266" y="176" width="52" height="52" rx="8" fill="#c8f06a"/><text x="292" y="210" font-size="18" fill="#101208">512</text>' +
      '</g>' +
      '<text x="24" y="288" font-family="Chakra Petch, sans-serif" font-size="12" fill="#b7b1da">Une las fichas</text>' +
      '</svg>';
  }

  function previewNeonDash() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Neon Dash">' +
      '<defs><linearGradient id="ng" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#140c2a"/><stop offset="100%" stop-color="#2a1240"/></linearGradient></defs>' +
      '<rect width="400" height="300" fill="url(#ng)"/>' +
      '<rect x="0" y="230" width="400" height="70" fill="#16132a"/><rect x="0" y="230" width="400" height="4" fill="#35e0c8"/>' +
      '<polygon points="260,230 275,200 290,230" fill="#ff4d8d"/><polygon points="290,230 305,200 320,230" fill="#ff4d8d"/>' +
      '<rect x="110" y="170" width="34" height="34" rx="4" fill="#35e0c8"/><rect x="118" y="178" width="8" height="8" fill="#0a0914"/><rect x="132" y="178" width="8" height="8" fill="#0a0914"/>' +
      '<rect x="90" y="204" width="20" height="26" rx="4" fill="#35e0c8" opacity="0.8"/>' +
      '<path d="M144 186 C 180 150, 220 150, 250 186" fill="none" stroke="rgba(53,224,200,0.4)" stroke-width="2" stroke-dasharray="6 5"/>' +
      '<circle cx="340" cy="170" r="14" fill="#ff4d8d"/><rect x="326" y="168" width="28" height="4" fill="#f4f2ff" opacity="0.6"/>' +
      '<text x="24" y="44" font-family="Chakra Petch, sans-serif" font-size="14" fill="#b7b1da">Distancia</text>' +
      '<text x="24" y="72" font-family="Chakra Petch, sans-serif" font-size="34" font-weight="700" fill="#ffffff">1280</text>' +
      '</svg>';
  }

  function previewDuelo() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Duelo Ion">' +
      '<rect width="400" height="300" fill="#090714"/>' +
      '<g stroke="rgba(255,255,255,0.06)" stroke-width="1">' +
      '<path d="M40 20v260M100 20v260M160 20v260M220 20v260M280 20v260M340 20v260"/>' +
      '<path d="M20 60h360M20 120h360M20 180h360M20 240h360"/>' +
      '</g>' +
      '<rect x="20" y="16" width="360" height="268" fill="none" stroke="rgba(53,224,200,0.35)" stroke-width="2"/>' +
      '<rect x="176" y="132" width="48" height="14" fill="#1d1938" stroke="#514a80" stroke-width="2"/>' +
      '<rect x="193" y="96" width="14" height="36" fill="#1d1938" stroke="#514a80" stroke-width="2"/>' +
      '<rect x="193" y="146" width="14" height="36" fill="#1d1938" stroke="#514a80" stroke-width="2"/>' +
      '<path d="M128 150 L170 150" stroke="#7ff7e8" stroke-width="3"/>' +
      '<path d="M272 150 L230 150" stroke="#ff9cbb" stroke-width="3"/>' +
      '<polygon points="96,150 128,136 120,150 128,164" fill="#0b3a36" stroke="#35e0c8" stroke-width="2.5"/>' +
      '<polygon points="304,150 272,136 280,150 272,164" fill="#3d1024" stroke="#ff4d8d" stroke-width="2.5"/>' +
      '<circle cx="114" cy="150" r="5" fill="#35e0c8"/>' +
      '<circle cx="286" cy="150" r="5" fill="#ff4d8d"/>' +
      '<rect x="34" y="30" width="30" height="7" fill="#35e0c8"/><rect x="68" y="30" width="30" height="7" fill="#35e0c8"/><rect x="102" y="30" width="30" height="7" fill="#2a2648"/>' +
      '<rect x="268" y="30" width="30" height="7" fill="#ff4d8d"/><rect x="302" y="30" width="30" height="7" fill="#2a2648"/><rect x="336" y="30" width="30" height="7" fill="#2a2648"/>' +
      '<text x="24" y="286" font-family="Chakra Petch, sans-serif" font-size="13" fill="#b7b1da">1 contra 1</text>' +
      '<text x="300" y="286" font-family="Chakra Petch, sans-serif" font-size="13" fill="#b7b1da">Ronda 3</text>' +
      '</svg>';
  }

  function previewSumo() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Sumo Neon">' +
      '<rect width="400" height="300" fill="#090714"/>' +
      '<circle cx="200" cy="152" r="112" fill="#121027" stroke="#35e0c8" stroke-width="4"/>' +
      '<circle cx="200" cy="152" r="84" fill="none" stroke="rgba(53,224,200,0.16)" stroke-width="2"/>' +
      '<circle cx="200" cy="152" r="52" fill="none" stroke="rgba(53,224,200,0.12)" stroke-width="2"/>' +
      '<g stroke="rgba(124,92,255,0.22)" stroke-width="1.5">' +
      '<path d="M200 40v224M88 152h224M121 73l158 158M279 73L121 231"/>' +
      '</g>' +
      '<circle cx="200" cy="152" r="18" fill="none" stroke="rgba(255,209,102,0.3)" stroke-width="2"/>' +
      '<circle cx="144" cy="152" r="24" fill="#0b3a36" stroke="#35e0c8" stroke-width="4"/>' +
      '<circle cx="144" cy="152" r="9" fill="#35e0c8"/>' +
      '<path d="M168 152 L180 146 L180 158 Z" fill="#ffffff"/>' +
      '<circle cx="256" cy="152" r="24" fill="#3d1024" stroke="#ff4d8d" stroke-width="4"/>' +
      '<circle cx="256" cy="152" r="9" fill="#ff4d8d"/>' +
      '<path d="M232 152 L220 146 L220 158 Z" fill="#ffffff"/>' +
      '<path d="M178 152 L192 145 L192 159" fill="none" stroke="#ffd166" stroke-width="2.5"/>' +
      '<path d="M222 152 L208 145 L208 159" fill="none" stroke="#ffd166" stroke-width="2.5"/>' +
      '<rect x="194" y="58" width="14" height="14" fill="#ffd166" transform="rotate(45 201 65)"/>' +
      '<text x="24" y="44" font-family="Chakra Petch, sans-serif" font-size="14" fill="#35e0c8">J1</text>' +
      '<text x="342" y="44" font-family="Chakra Petch, sans-serif" font-size="14" fill="#ff4d8d">J2</text>' +
      '<text x="24" y="70" font-family="Chakra Petch, sans-serif" font-size="26" font-weight="700" fill="#ffffff">2</text>' +
      '<text x="360" y="70" font-family="Chakra Petch, sans-serif" font-size="26" font-weight="700" fill="#ffffff" text-anchor="end">1</text>' +
      '<text x="200" y="286" font-family="Chakra Petch, sans-serif" font-size="13" fill="#b7b1da" text-anchor="middle">Primero a 3 rondas</text>' +
      '</svg>';
  }

  function previewFutbol1v1() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Fútbol 1v1">' +
      '<rect width="400" height="300" fill="#0f3d28"/>' +
      '<rect x="0" y="0" width="40" height="300" fill="rgba(255,255,255,0.03)"/>' +
      '<rect x="80" y="0" width="40" height="300" fill="rgba(255,255,255,0.03)"/>' +
      '<rect x="160" y="0" width="40" height="300" fill="rgba(255,255,255,0.03)"/>' +
      '<rect x="240" y="0" width="40" height="300" fill="rgba(255,255,255,0.03)"/>' +
      '<rect x="320" y="0" width="40" height="300" fill="rgba(255,255,255,0.03)"/>' +
      '<rect x="18" y="18" width="364" height="264" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="3"/>' +
      '<line x1="200" y1="18" x2="200" y2="282" stroke="rgba(255,255,255,0.8)" stroke-width="3"/>' +
      '<circle cx="200" cy="150" r="42" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="3"/>' +
      '<circle cx="200" cy="150" r="4" fill="#fff"/>' +
      '<rect x="18" y="95" width="44" height="110" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="3"/>' +
      '<rect x="338" y="95" width="44" height="110" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="3"/>' +
      '<rect x="0" y="115" width="18" height="70" fill="rgba(53,224,200,0.25)" stroke="#35e0c8" stroke-width="2"/>' +
      '<rect x="382" y="115" width="18" height="70" fill="rgba(255,107,157,0.25)" stroke="#ff6b9d" stroke-width="2"/>' +
      '<circle cx="120" cy="150" r="16" fill="#35e0c8" stroke="#fff" stroke-width="2"/>' +
      '<circle cx="280" cy="150" r="16" fill="#ff6b9d" stroke="#fff" stroke-width="2"/>' +
      '<circle cx="200" cy="150" r="10" fill="#f4f2ff" stroke="#8a8682" stroke-width="2"/>' +
      '<text x="28" y="46" font-family="Chakra Petch, sans-serif" font-size="26" font-weight="700" fill="#35e0c8">1</text>' +
      '<text x="360" y="46" font-family="Chakra Petch, sans-serif" font-size="26" font-weight="700" fill="#ff6b9d">0</text>' +
      '<text x="200" y="46" font-family="Chakra Petch, sans-serif" font-size="12" fill="#d8efe4" text-anchor="middle">1:24</text>' +
      '</svg>';
  }

  function previewAirHockey() {
    return '' +
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista previa de Air Hockey">' +
      '<rect width="400" height="300" fill="#10162d"/>' +
      '<rect x="18" y="18" width="364" height="264" rx="14" fill="none" stroke="#6a7ae8" stroke-width="4"/>' +
      '<line x1="200" y1="18" x2="200" y2="282" stroke="rgba(255,255,255,0.35)" stroke-width="3"/>' +
      '<circle cx="200" cy="150" r="44" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="3"/>' +
      '<circle cx="200" cy="150" r="5" fill="rgba(255,255,255,0.6)"/>' +
      '<path d="M18 110 A40 40 0 0 1 18 190" fill="none" stroke="rgba(53,224,200,0.6)" stroke-width="3"/>' +
      '<path d="M382 110 A40 40 0 0 0 382 190" fill="none" stroke="rgba(255,107,157,0.6)" stroke-width="3"/>' +
      '<rect x="4" y="118" width="14" height="64" fill="rgba(53,224,200,0.2)" stroke="#35e0c8" stroke-width="2"/>' +
      '<rect x="382" y="118" width="14" height="64" fill="rgba(255,107,157,0.2)" stroke="#ff6b9d" stroke-width="2"/>' +
      '<circle cx="120" cy="150" r="24" fill="#35e0c8" stroke="#fff" stroke-width="3"/>' +
      '<circle cx="120" cy="150" r="10" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>' +
      '<circle cx="290" cy="165" r="24" fill="#ff6b9d" stroke="#fff" stroke-width="3"/>' +
      '<circle cx="290" cy="165" r="10" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>' +
      '<circle cx="200" cy="140" r="12" fill="#ffd166" stroke="#8a5a10" stroke-width="2"/>' +
      '<text x="34" y="48" font-family="Chakra Petch, sans-serif" font-size="24" font-weight="700" fill="#35e0c8">3</text>' +
      '<text x="352" y="48" font-family="Chakra Petch, sans-serif" font-size="24" font-weight="700" fill="#ff6b9d">2</text>' +
      '<text x="200" y="286" font-family="Chakra Petch, sans-serif" font-size="12" fill="#b7b1da" text-anchor="middle">Primero a 7</text>' +
      '</svg>';
  }
  var PREVIEWS = {
    "duelo-ion": previewDuelo,
    "sumo-neon": previewSumo,
    snake: previewSnake,
    orbita: previewOrbita,
    cazaburbujas: previewBurbujas,
    memoria: previewMemoria,
    reflejos: previewReflejos,
    apilador: previewApilador,
    disparo: previewDisparo,
    moto: previewMoto,
    "nova-strike": previewNova,
    "turbo-rush": previewTurbo,
    ladrillos: previewLadrillos,
    "2048": preview2048,
    "neon-dash": previewNeonDash,
    "futbol-1v1": previewFutbol1v1,
    "air-hockey": previewAirHockey
  };

  function renderPreview(game, animate) {
    if (!game) return;
    var doSwap = function () {
      previewName.textContent = game.titulo;
      previewTag.textContent = game.categoria + (game.jugadores >= 2 ? ' · 2 jugadores' : '');
      previewFact.textContent = game.destacable || game.descripcion;
      var fn = PREVIEWS[game.id];
      previewScreen.innerHTML = fn ? fn() : previewSnake();
      if (previewDisc) {
        previewDisc.style.background = game.color || '#3a1230';
        previewDisc.style.opacity = game.estado === 'disponible' ? '0.28' : '0.16';
      }

      if (game.estado === 'disponible') {
        previewCta.href = game.rutaHtml;
        previewCta.removeAttribute('aria-disabled');
        previewCta.querySelector('.preview-cta__label').textContent = 'Jugar ahora';
      } else {
        previewCta.href = '#';
        previewCta.setAttribute('aria-disabled', 'true');
        previewCta.querySelector('.preview-cta__label').textContent = 'Próximamente';
      }
    };

    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      previewFrame.classList.remove('is-swapping');
      doSwap();
      return;
    }

    previewFrame.classList.add('is-swapping');
    window.clearTimeout(renderPreview._t);
    renderPreview._t = window.setTimeout(function () {
      doSwap();
      previewFrame.classList.remove('is-swapping');
    }, 150);
  }

  function renderFilters() {
    filtersEl.innerHTML = '';
    getCategories().forEach(function (cat) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn';
      btn.textContent = cat;
      btn.setAttribute('aria-pressed', cat === state.category ? 'true' : 'false');
      btn.addEventListener('click', function () {
        if (state.category !== cat) sfx('select');
        state.category = cat;
        renderFilters();
        renderList();
      });
      filtersEl.appendChild(btn);
    });
  }

  function renderList() {
    var games = filteredGames();
    listEl.innerHTML = '';

    if (games.length === 0) {
      emptyEl.hidden = false;
      countEl.textContent = '0 juegos';
      return;
    }

    emptyEl.hidden = true;

    var activeInList = false;
    for (var i = 0; i < games.length; i++) {
      if (games[i].id === state.activeId) { activeInList = true; break; }
    }
    if (!activeInList) {

      var next = games[0];
      for (var j = 0; j < games.length; j++) {
        if (games[j].estado === 'disponible') { next = games[j]; break; }
      }
      state.activeId = next.id;
      renderPreview(next, true);
    }

    games.forEach(function (game, index) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'game-row' + (game.id === state.activeId ? ' is-active' : '') + (game.estado !== 'disponible' ? ' is-soon' : '');
      btn.dataset.id = game.id;
      btn.setAttribute('aria-pressed', game.id === state.activeId ? 'true' : 'false');

      var left = document.createElement('span');
      left.className = 'game-row__name';

      var dot = document.createElement('span');
      dot.className = 'game-row__dot';
      dot.setAttribute('aria-hidden', 'true');
      left.appendChild(dot);

      var nameText = document.createElement('span');
      nameText.textContent = game.titulo;
      left.appendChild(nameText);

      if (game.jugadores >= 2) {
        var tag = document.createElement('span');
        tag.className = 'game-row__tag';
        tag.textContent = '2P';
        tag.title = 'Multijugador local';
        left.appendChild(tag);
      }

      var meta = document.createElement('span');
      meta.className = 'game-row__meta';
      meta.textContent = game.categoria;

      var status = document.createElement('span');
      status.className = 'game-row__status' + (game.estado === 'disponible' ? ' is-live' : '');
      status.textContent = game.estado === 'disponible' ? 'Listo' : 'Pronto';

      btn.appendChild(left);
      btn.appendChild(meta);
      btn.appendChild(status);

      btn.addEventListener('click', function () {
        selectGame(game.id, true, true);
      });
      btn.addEventListener('mouseenter', function () {
        if (window.matchMedia('(hover: hover)').matches) selectGame(game.id, true, false);
      });
      btn.addEventListener('focus', function () {
        selectGame(game.id, false, false);
      });

      listEl.appendChild(btn);
    });

    var available = games.filter(function (g) { return g.estado === 'disponible'; }).length;
    var label = games.length === 1 ? '1 juego' : games.length + ' juegos';
    if (available !== games.length) {
      label += ' · ' + available + (available === 1 ? ' disponible' : ' disponibles');
    }
    countEl.textContent = label;
  }

  function selectGame(id, animate, playSound) {
    if (state.activeId === id) return;
    state.activeId = id;
    var game = byId(id);
    renderPreview(game, animate);
    if (playSound) sfx('click');
    else sfx('hover');
    var rows = listEl.querySelectorAll('.game-row');
    rows.forEach(function (row) {
      var active = row.dataset.id === id;
      row.classList.toggle('is-active', active);
      row.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function animateCount(el, to) {
    if (!el) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { el.textContent = String(to); return; }
    var from = 0;
    var duration = 900;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / duration);
      var ease = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(from + (to - from) * ease));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function renderStats() {
    var total = JUEGOS.length;
    var available = JUEGOS.filter(function (g) { return g.estado === 'disponible'; }).length;
    var heroCount = document.getElementById('resumen-hero');
    if (heroCount) heroCount.textContent = total + (total === 1 ? ' juego' : ' juegos');

    var targets = [
      { el: statJuegos, value: total },
      { el: statDisponibles, value: available }
    ];
    var done = false;
    function run() {
      if (done) return;
      done = true;
      targets.forEach(function (t) { animateCount(t.el, t.value); });
    }

    var section = document.getElementById('numeros');
    if (!section || !('IntersectionObserver' in window)) { run(); return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { run(); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { run(); io.disconnect(); }
      });
    }, { threshold: 0.3 });
    io.observe(section);
  }

  function initReveal() {
    var selectors = [
      '.hero__eyebrow-text', '.hero__title', '.hero__lead', '.hero__actions', '.hero__machine',
      '.showcase__head', '.showcase__controls', '.showcase__layout',
      '.arcade-strip__photo--a', '.arcade-strip__quote', '.arcade-strip__photo--b',
      '.stats__head', '.stat-tile--big', '.stat-tile--mid', '.stat-tile--small', '.stats__note',
      '.big-cta__inner', '.footer__brand', '.footer__cols', '.footer__bottom'
    ];
    var nodes = [];
    selectors.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) { nodes.push(el); });
    });

    var groups = [
      ['.hero__eyebrow-text', '.hero__title', '.hero__lead', '.hero__actions', '.hero__machine'],
      ['.arcade-strip__photo--a', '.arcade-strip__quote', '.arcade-strip__photo--b'],
      ['.stats__head', '.stat-tile--big', '.stat-tile--mid', '.stat-tile--small', '.stats__note']
    ];
    groups.forEach(function (group) {
      var delay = 0;
      group.forEach(function (sel) {
        var el = document.querySelector(sel);
        if (el) { el.style.setProperty('--delay', delay + 'ms'); delay += 90; }
      });
    });

    nodes.forEach(function (el) { el.classList.add('reveal'); });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    nodes.forEach(function (el) { io.observe(el); });
  }

  function initSearch() {
    if (!searchEl) return;
    searchEl.addEventListener('input', function () {
      state.query = searchEl.value;
      renderList();
    });
  }

  function initSound() {
    var btn = document.getElementById('mute-btn');
    var label = document.getElementById('mute-btn-text');
    function sync() {
      var on = window.SFX && window.SFX.enabled;
      if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (btn) btn.setAttribute('aria-label', on ? 'Desactivar sonido' : 'Activar sonido');
      if (label) label.textContent = on ? 'Sonido: ON' : 'Sonido';
    }
    sync();
    if (btn) {
      btn.addEventListener('click', function () {
        if (!window.SFX) return;
        window.SFX.initAudio();
        var on = window.SFX.toggle();
        sync();
        if (on) window.SFX.confirm();
      });
    }

    var enableAudio = function () {
      if (window.SFX) window.SFX.initAudio();
      document.removeEventListener('pointerdown', enableAudio);
      document.removeEventListener('keydown', enableAudio);
    };
    document.addEventListener('pointerdown', enableAudio);
    document.addEventListener('keydown', enableAudio);
  }

  function sfx(name) {
    if (window.SFX && typeof window.SFX[name] === 'function') {
      try { window.SFX[name](); } catch (e) {}
    }
  }

  function init() {
    if (typeof JUEGOS === 'undefined' || !JUEGOS.length) {
      emptyEl.hidden = false;
      emptyEl.textContent = 'No se pudo cargar el catálogo de juegos.';
      return;
    }
    var first = JUEGOS[0];
    for (var i = 0; i < JUEGOS.length; i++) {
      if (JUEGOS[i].estado === 'disponible') { first = JUEGOS[i]; break; }
    }
    state.activeId = first.id;
    renderStats();
    renderFilters();
    renderList();
    renderPreview(first, false);
    initSearch();
    initReveal();
    initSound();
    document.querySelectorAll('.btn-play, .preview-cta, .big-cta__button, .footer__small-btn, .top-link').forEach(function(el){
      el.addEventListener('click', function(){ sfx('confirm'); });
    });

    window.SalaDeJuegos = {
      getGames: function () { return JUEGOS.slice(); },
      getActiveGame: function () { return byId(state.activeId); },
      refresh: function () { renderFilters(); renderList(); renderStats(); renderPreview(byId(state.activeId), false); }
    };

    if (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url && window.SUPABASE_CONFIG.anonKey && typeof window.loadGamesFromSupabase === 'function') {
      window.loadGamesFromSupabase();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


