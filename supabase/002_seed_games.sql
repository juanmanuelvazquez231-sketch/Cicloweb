-- ============================================================
-- SALA DE JUEGOS · Supabase · 002 seed del catálogo
-- Ejecuta 001_schema.sql ANTES que este archivo.
-- Inserta/actualiza los 15 juegos del catálogo local.
-- Es idempotente: si lo repites, actualiza en vez de duplicar.
-- ============================================================

insert into public.games
  (id, titulo, descripcion, categoria, ruta_html, estado, color, destacable, jugadores, orden)
values
  ('duelo-ion', 'Duelo Ion', 'Duelo espacial para dos jugadores: naves, balas que rebotan y mejoras.', 'Shooter', 'games/duelo-ion/index.html', 'disponible', '#35e0c8', 'Dos jugadores, una arena y cinco rondas.', 2, 1),
  ('sumo-neon', 'Sumo Neon', 'Empuja a tu rival fuera de una plataforma que se encoge. Dash y mejoras.', 'Arcade', 'games/sumo-neon/index.html', 'disponible', '#ffd166', 'Primero a tres rondas. El borde no perdona.', 2, 2),
  ('nova-strike', 'Nova Strike', 'Shooter espacial vertical: oleadas, jefes y power-ups.', 'Shooter', 'games/nova-strike/index.html', 'disponible', '#7c5cff', 'Esquiva, dispara y derriba al jefe.', 1, 3),
  ('disparo', 'Disparo', 'Defiende tu nave, esquiva balas y limpia oleadas de invasores.', 'Shooter', 'games/disparo/index.html', 'disponible', '#ff4d8d', 'Esquiva, dispara y sobrevive a la oleada.', 1, 4),
  ('moto', 'Moto Turbo', 'Salta obstáculos, recoge gasolina y corre lo más lejos posible.', 'Carreras', 'games/moto/index.html', 'disponible', '#35e0c8', 'Acelera, salta y no mires atrás.', 1, 5),
  ('turbo-rush', 'Turbo Rush', 'Carrera de coches en perspectiva. Adelanta tráfico a toda velocidad.', 'Carreras', 'games/turbo-rush/index.html', 'disponible', '#ffb020', 'Adelanta, esquiva y pisa a fondo.', 1, 6),
  ('neon-dash', 'Neon Dash', 'Runner de plataformas neón: salta pinchos y encadena doble salto.', 'Arcade', 'games/neon-dash/index.html', 'disponible', '#36d6c3', 'Salta, desliza y no caigas.', 1, 7),
  ('snake', 'Snake', 'Come, crece y no te choques. Cada manzana acelera la partida.', 'Arcade', 'games/juego-ejemplo/index.html', 'disponible', '#63e6c3', 'Come manzanas, crece y no choques.', 1, 8),
  ('orbita', 'Órbita', 'Gira alrededor del núcleo y esquiva los impactos. Un toque lo cambia todo.', 'Arcade', 'games/orbita/index.html', 'disponible', '#ff8a3d', 'Salta de órbita en el momento justo.', 1, 9),
  ('ladrillos', 'Ladrillos', 'Rompe todos los ladrillos con la bola sin dejarla caer.', 'Arcade', 'games/ladrillos/index.html', 'disponible', '#ff6b9d', 'Rebota, rompe y limpia la pantalla.', 1, 10),
  ('2048', '2048', 'Une fichas iguales y llega al 2048. Puro vicio de puzzle.', 'Puzzle', 'games/2048/index.html', 'disponible', '#ffd166', 'Une fichas y alcanza el 2048.', 1, 11),
  ('cazaburbujas', 'Cazaburbujas', 'Revienta burbujas antes de que se escapen. Rápido y adictivo.', 'Puzzle', 'games/cazaburbujas/index.html', 'disponible', '#c8f06a', 'Revienta la cadena antes de que suba.', 1, 12),
  ('memoria', 'Memoria Duelo', 'Duelo local de memoria para dos jugadores: encontrad parejas y sumad más que el rival.', 'Puzzle', 'games/memoria/index.html', 'disponible', '#b89cff', 'Acierta y repites turno. Primer duelo al mejor recuerdo.', 2, 13),
  ('reflejos', 'Reflejos', 'Pulsa justo cuando cambie la señal. Mide tu tiempo de reacción.', 'Habilidad', 'games/reflejos/index.html', 'proximamente', '#ffd27a', 'Reacciona antes de que sea tarde.', 1, 14),
  ('apilador', 'Apilador', 'Apila bloques con precisión milimétrica. Cuanto más alto, mejor.', 'Habilidad', 'games/apilador/index.html', 'proximamente', '#7ad6ff', 'Coloca el bloque perfecto.', 1, 15)
on conflict (id) do update set
  titulo      = excluded.titulo,
  descripcion = excluded.descripcion,
  categoria   = excluded.categoria,
  ruta_html   = excluded.ruta_html,
  estado      = excluded.estado,
  color       = excluded.color,
  destacable  = excluded.destacable,
  jugadores   = excluded.jugadores,
  orden       = excluded.orden;
