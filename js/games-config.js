const JUEGOS = [
  {
    id: "duelo-ion",
    titulo: "Duelo Ion",
    descripcion: "Duelo espacial para dos jugadores: naves, balas que rebotan y mejoras.",
    categoria: "Shooter",
    rutaHtml: "games/duelo-ion/index.html",
    estado: "disponible",
    color: "#35e0c8",
    destacable: "Dos jugadores, una arena y cinco rondas.",
    jugadores: 2
  },
  {
    id: "sumo-neon",
    titulo: "Sumo Neon",
    descripcion: "Empuja a tu rival fuera de una plataforma que se encoge. Dash y mejoras.",
    categoria: "Arcade",
    rutaHtml: "games/sumo-neon/index.html",
    estado: "disponible",
    color: "#ffd166",
    destacable: "Primero a tres rondas. El borde no perdona.",
    jugadores: 2
  },
  {
    id: "nova-strike",
    titulo: "Nova Strike",
    descripcion: "Shooter espacial vertical: oleadas, jefes y power-ups.",
    categoria: "Shooter",
    rutaHtml: "games/nova-strike/index.html",
    estado: "disponible",
    color: "#7c5cff",
    destacable: "Esquiva, dispara y derriba al jefe."
  },
  {
    id: "disparo",
    titulo: "Disparo",
    descripcion: "Defiende tu nave, esquiva balas y limpia oleadas de invasores.",
    categoria: "Shooter",
    rutaHtml: "games/disparo/index.html",
    estado: "disponible",
    color: "#ff4d8d",
    destacable: "Esquiva, dispara y sobrevive a la oleada."
  },
  {
    id: "moto",
    titulo: "Moto Turbo",
    descripcion: "Salta obstáculos, recoge gasolina y corre lo más lejos posible.",
    categoria: "Carreras",
    rutaHtml: "games/moto/index.html",
    estado: "disponible",
    color: "#35e0c8",
    destacable: "Acelera, salta y no mires atrás."
  },
  {
    id: "turbo-rush",
    titulo: "Turbo Rush",
    descripcion: "Carrera de coches en perspectiva. Adelanta tráfico a toda velocidad.",
    categoria: "Carreras",
    rutaHtml: "games/turbo-rush/index.html",
    estado: "disponible",
    color: "#ffb020",
    destacable: "Adelanta, esquiva y pisa a fondo."
  },
  {
    id: "neon-dash",
    titulo: "Neon Dash",
    descripcion: "Runner de plataformas neón: salta pinchos y encadena doble salto.",
    categoria: "Arcade",
    rutaHtml: "games/neon-dash/index.html",
    estado: "disponible",
    color: "#36d6c3",
    destacable: "Salta, desliza y no caigas."
  },
  {
    id: "snake",
    titulo: "Snake",
    descripcion: "Come, crece y no choques. Cada manzana acelera la partida.",
    categoria: "Arcade",
    rutaHtml: "games/juego-ejemplo/index.html",
    estado: "disponible",
    color: "#63e6c3",
    destacable: "Come manzanas, crece y no choques."
  },
  {
    id: "orbita",
    titulo: "Órbita",
    descripcion: "Gira alrededor del núcleo y esquiva los impactos. Un toque lo cambia todo.",
    categoria: "Arcade",
    rutaHtml: "games/orbita/index.html",
    estado: "disponible",
    color: "#ff8a3d",
    destacable: "Salta de órbita en el momento justo."
  },
  {
    id: "ladrillos",
    titulo: "Ladrillos",
    descripcion: "Rompe todos los ladrillos con la bola sin dejarla caer.",
    categoria: "Arcade",
    rutaHtml: "games/ladrillos/index.html",
    estado: "disponible",
    color: "#ff6b9d",
    destacable: "Rebota, rompe y limpia la pantalla."
  },
  {
    "id": "2048",
    "titulo": "2048",
    "descripcion": "Une fichas iguales y llega al 2048. Puro vicio de puzzle.",
    "categoria": "Puzzle",
    "rutaHtml": "games/2048/index.html",
    "estado": "disponible",
    "color": "#ffd166",
    "destacable": "Une fichas y alcanza el 2048."
  },
  {
    "id": "cazaburbujas",
    "titulo": "Cazaburbujas",
    "descripcion": "Revienta burbujas antes de que se escapen. Rápido y adictivo.",
    "categoria": "Puzzle",
    "rutaHtml": "games/cazaburbujas/index.html",
    "estado": "disponible",
    "color": "#c8f06a",
    "destacable": "Revienta la cadena antes de que suba."
  },
  {
    "id": "memoria",
    "titulo": "Memoria Duelo",
    "descripcion": "Duelo local de memoria para dos jugadores: encontrad parejas y sumad más que el rival.",
    "categoria": "Puzzle",
    "rutaHtml": "games/memoria/index.html",
    "estado": "disponible",
    "color": "#b89cff",
    "destacable": "Acierta y repites turno. Primer duelo al mejor recuerdo.",
    "jugadores": 2
  },
  {
    "id": "reflejos",
    "titulo": "Reflejos",
    "descripcion": "Pulsa justo cuando cambie la señal. Mide tu tiempo de reacción.",
    "categoria": "Habilidad",
    "rutaHtml": "games/reflejos/index.html",
    "estado": "disponible",
    "color": "#ffd27a",
    "destacable": "Reacciona antes de que sea tarde."
  },
  {
    "id": "apilador",
    "titulo": "Apilador",
    "descripcion": "Apila bloques con precisión milimétrica. Cuanto más alto, mejor.",
    "categoria": "Habilidad",
    "rutaHtml": "games/apilador/index.html",
    "estado": "disponible",
    "color": "#7ad6ff",
    "destacable": "Coloca el bloque perfecto."
  },
  {
    "id": "futbol",
    "titulo": "Adivina el Jugador",
    "descripcion": "Adivina el futbolista con las pistas. Escribe el nombre antes de quedarte sin intentos.",
    "categoria": "Deportes",
    "rutaHtml": "games/futbol/index.html",
    "estado": "disponible",
    "color": "#7CFF6B",
    "destacable": "Elige dificultad y pide pistas. ¿Lo sacas?"
  },
  {
    "id": "futbol-1v1",
    "titulo": "Fútbol 1v1",
    "descripcion": "Partido rápido de fútbol para dos: empuja el balón, chuta y marca más goles.",
    "categoria": "Deportes",
    "rutaHtml": "games/futbol-1v1/index.html",
    "estado": "disponible",
    "color": "#7CFF6B",
    "destacable": "2 minutos, 2 jugadores, 1 ganador.",
    "jugadores": 2
  },
  {
    "id": "air-hockey",
    "titulo": "Air Hockey",
    "descripcion": "Mesa de air hockey para dos jugadores. Golpea el disco y defiende tu portería.",
    "categoria": "Arcade",
    "rutaHtml": "games/air-hockey/index.html",
    "estado": "disponible",
    "color": "#35e0c8",
    "destacable": "Primero a 7 goles se lleva la mesa.",
    "jugadores": 2
  }
];
