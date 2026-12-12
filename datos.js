/* =====================================================================
   TRIVIA NIGHT · DATOS
   Acá se edita todo el contenido. La app (index.html) no hace falta tocarla.
   - Textos entre comillas simples: 'así'. Si el texto lleva un apóstrofo, usá comillas dobles.
   - Cada elemento de una lista termina con coma.
   - Si algo deja de andar después de editar, casi siempre es una coma o una comilla faltante.
   ===================================================================== */

window.TRIVIA = {
  titulo: 'El Ticket Dorado',
  estilo: 'clasico',              // diseño: 'moderno' (estilo TV, como el logo nuevo) o 'clasico' (teatro: letras con serifa y marcos dorados, el de antes)
  premio: 'El Ticket Dorado',     // lo que se lleva el ganador ("¿Quién se llevará El Ticket Dorado?", "Y El Ticket Dorado es para…")
  edicion: 'Edición Bioingeniería 2026',

  /* ---------- Apertura de cine ----------
     Antes de la fanfarria: "Apaguen sus celulares" mientras baja la luz, y después estos créditos, uno por vez.
     { estudio, texto } = logo de productora · { chico, grande } = texto chico arriba y grande abajo. */
  creditos: [
    // Intro de estudio "El monumento" (dura 11 s; para cambiarlo: ms: 12000).
    // monograma: letras del emblema (si no, las iniciales) · anillo: texto alrededor del emblema
    { estudio: 'Lautaro Entertainment', texto: 'presenta', monograma: 'LE', anillo: 'Lautaro Entertainment · MMXXVI' },
    { chico: 'una producción para', grande: 'Bioingeniería' },
    { chico: 'en asociación con', grande: 'Claude' },
    { chico: 'con datos extraídos de', grande: 'GLPI y Metabase' },
    { chico: 'basada en', grande: 'Datos reales' },
    { chico: 'protagonizada por personal del', grande: 'Hospital Italiano' },
    { chico: 'y un agradecimiento muy especial', grande: 'A cada persona\nque hizo una incidencia' },   // \n = dónde corta el renglón
    { chico: 'MMXXVI', grande: 'Segunda edición' },
  ],
  apertura: {
    credito: 2800,          // ms de cada crédito (si no se usa duracionCreditos)
    duracionCreditos: 64000,  // ms: los créditos duran lo mismo que la música (1:04) y se reparten solos
    estudioMs: 12000,       // la intro de estudio
    finalMs: 16000,         // el último ("Segunda edición"), más largo
    silencio: 5,            // segundos de silencio (luz bajando, pantalla quieta) entre el final de la previa y el primer aviso
    climax: null,           // segundo de la música en que cae el golpe del final (null = 2 s después de que entra)
    golpes: 'extremos',     // golpe grave en los créditos: 'todos', 'extremos' (solo el último) o 'ninguno'
    graveEstudio: true,     // golpe grave cuando el emblema de la intro de estudio se asienta
    graves: true,           // cada aviso entra con un golpe grave de cine (false = avisos en silencio)
    volGraves: 1,           // volumen de los graves (0 a 1.5)
    // Avisos de sala antes de los créditos. ms opcional; si no, se calcula por el largo del texto.
    // sonido (opcional): 'grave' (el de siempre), 'envolvente' (crece, gira por la sala y golpea), 'audio/archivo.mp3' o '' (silencio).
    // audio opcional: 'audio/archivo.mp3' subido al repositorio (por ejemplo, una voz en off grabada).
    // Locución de sala: el audio (subido al repositorio) con una placa por frase. en = segundo del audio en que arranca esa frase.
    // Si está, reemplaza a los avisos de abajo. Sin archivo = avisos mudos.
    locucion: {
      archivo: 'avisos.mp3', volumen: 1,
      placas: [   // una por concepto: ícono y título; la letra chica va completa. en = segundo en que arranca la frase
        { en: 0,     texto: 'Bienvenidos' },                                     // Buenas noches · bienvenida a esta sala
        { en: 5.4,   icono: 'butaca',   texto: 'Tomá asiento' },                 // la función está por comenzar · tomá asiento
        { en: 14.3,  icono: 'mudo',     texto: 'Silencio' },                     // silencio durante las presentaciones
        { en: 21.35, icono: 'celular',  texto: 'Sin dispositivos' },             // silenciá tu celular · no consultar dispositivos
        { en: 32.15, icono: 'salida',   texto: 'Salida de emergencia' },         // … si no sumás ningún punto
        { en: 40.6,  icono: 'camara',   texto: 'Fotos con discreción' },
        { en: 44.55, icono: 'comida',   texto: 'Bebidas y comida' },             // … provisiones a mano
        { en: 54.45, icono: 'balanza',  texto: 'Decisiones inapelables' },       // … no discutir, podrían restarte puntos
        { en: 64.2,  estilo: 'legal',   texto: 'La organización no se responsabiliza por daños ocasionados a la reputación a causa de los resultados.' },
        { en: 70.95, texto: 'El Ticket Dorado', sub: 'comienza en instantes', hasta: 79.5 },   // te deseamos una excelente función · El Ticket Dorado… comienza en instantes
      ],
    },
    // Cuenta regresiva con voz, entre los avisos y el cortometraje. Segundos del mp3.
    // silencioAntes: segundos de negro y silencio después de los avisos · desde: arranca sin la música del principio
    // hasta: corta en el 1, antes del "go" · numeros: dónde dice cada número (10 → 1)
    // placas: "en" = dónde empieza cada frase; queda en pantalla hasta la siguiente (dura: opcional, para que se vaya antes).
    //   Lo más fácil para afinarlas: en el ensayo, en el celu, "🎯 Marcar las frases" y tocar cuando empieza cada una.
    // Voz de bienvenida ("ladies and gentlemen"): va después de los avisos y antes del corto, con sus frases en pantalla.
    // velocidad 0.9 = 10 % más lenta sin cambiar el tono (tono: 'grave' para que también baje) · hasta: segundo del audio en que termina
    voz: {
      archivo: '',   // sacada: sin voz de bienvenida (era 'voz-presentacion.mp3'; volvé a ponerlo para que vuelva)
      volumen: 0.43, velocidad: 0.9, silencioAntes: 10, desde: 0, hasta: 19,
      placas: [
        { en: 2.8,  texto: '¿Están listos?' },
        { en: 7,    texto: 'Damas y caballeros' },
        { en: 11.5, texto: 'Bienvenidos' },
      ],
    },
    // La cuenta regresiva ahora va después de la fanfarria y antes de tu entrada: termina en el 1 y arranca tu tema.
    cuenta: {
      archivo: '',   // sacada: sin cuenta regresiva ni «Damas y caballeros» (era 'cuenta-regresiva.mp3'). Aparecía solo al empezar a mano desde la previa
      volumen: 0.72, silencioAntes: 2, desde: 8.9, hasta: 54.85,
      salto: [39.2, 46.96],   // corta justo antes del «10» y sigue desde el «5» (null = la cuenta entera)
      placas: [
        { en: 9.2,  texto: 'Damas y caballeros' },
        { en: 11.9, texto: 'Su atención, por favor' },
        { en: 15.7, texto: 'La espera terminó' },
        { en: 18.2, texto: 'El escenario está listo' },
        { en: 21.0, texto: 'Respiren hondo' },
        { en: 24.0, texto: 'Están por presenciar algo realmente espectacular' },
        { en: 31.1, texto: 'Es la hora de la cuenta final' },
        { en: 35.8, texto: 'La función comienza en…' },
      ],
      numeros: [39.34, 40.80, 42.38, 43.98, 45.58, 47.08, 48.70, 50.22, 51.92, 53.44],
    },
    avisos: [
      // icono: 'shh', 'celular', 'silencio', 'marcador', 'salida', 'sonido', 'reloj' o 'estrella'
      { icono: 'shh',      texto: 'Silencio, por favor', sub: 'Se apagan las luces de la sala', sonido: '' },   // sin sonido
      { icono: 'celular',  texto: 'Por favor, apaguen sus celulares', sub: 'La función está por comenzar' },
      { icono: 'silencio', texto: 'Se ruega no soplar las respuestas', sub: 'El que sabe, sabe' },
      { icono: 'marcador', texto: 'Tengan a mano su pizarra y marcador', sub: 'Las respuestas se escriben, no se gritan' },
      { icono: 'salida',   texto: 'Las salidas de emergencia están señalizadas', sub: 'Pero nadie se va hasta el final' },
    ],
  },

  /* Conexión celu ↔ tele: en el celu se reconecta a mano (tocando el estado 🔄).
     pantallaAuto: la tele rehace sola un servidor que se cae (no se la puede tocar en el show). false = también a mano.
     celuAguante: segundos que el celu aguanta sin dar señales antes de que el servidor corte (salir de la app un rato, pantalla
     bloqueada). Antes eran 8 s: por eso se cortaba apenas salías. */
  conexion: { pantallaAuto: true, celuAguante: 60 },

  /* ---------- Previa automática ----------
     Desde el celu tocás "Comenzar previa automática". Antes de cada paso aparece un aviso con cuenta regresiva
     y un botón para deshacer: si lo tocás, se frena toda la secuencia y seguís a mano.
     en: segundo de la pista · resta: segundos antes del final · fin: cuando termina la pista */
  previa: {
    resumen: 'Luz de sala (tira apagada) y Hold the Line al 30 → al 2:30, pantalla de gala → a 1 min del final, baja la luz, prende la tira y el volumen sube hasta 70 → al terminar, arranca la apertura.',
    inicio: { luz: 'salaInicio', pista: 'pista0', volumen: 30, pantalla: 'apagado' },   // volumen: también para la música de espera   // salaInicio = luz de sala con la tira apagada; la tira prende cuando baja la luz (ambiente)
    pasos: [
      { en: 150, pantalla: 'gala', aviso: 'Pantalla de gala' },   // a los 2:30 de Hold the Line
      { resta: 60, luz: 'ambiente', volumen: 70, rampa: true, aviso: 'Luz ambiente y volumen subiendo hasta 70' },
      { fin: true, siguiente: true, aviso: 'Arranca la apertura de cine' },
    ],
    avisoSeg: 8,             // segundos de aviso antes de cada paso
    pruebaDesde: 170,        // para probar: tildando "🧪 Prueba" en el celu, Hold the Line arranca en 2:50 (ya en la pantalla de gala, a punto de bajar la luz)
    hastaGolpe: true,        // al terminar la previa sigue sola: apertura, fanfarria, tu entrada y el golpe (false = se frena en la apertura)
  },

  /* ---------- Cortometraje antes de la película (como Pixar) ----------
     Va después de los avisos de sala y la cuenta regresiva, y antes de la intro de estudio.
     A pantalla completa, sin controles; cuando termina sigue sola.
     inicio / fin: segundos para recortarlo (fin sirve para cortar antes de la pantalla final de YouTube) · volumen: 0 a 1 */
  corto: { local: true, archivo: '', id: '', nombre: 'La historia de Bioingeniería', inicio: 0, fin: null, volumen: 1,
           presenta: { estudio: 'Bioingeniería Animation Studios', texto: 'presenta' }, negroAntes: 3, negroDespues: 10,   // negroAntes: segundos en negro antes del cartel de la productora
           // advertencias antes del video, una por pantalla (\n = otro párrafo en la misma pantalla; seg: cuánto queda, si querés fijarlo)
           advertencias: [
             'Esta historia está basada en hechos reales.',
             'Algunos acontecimientos y lugares fueron adaptados con fines narrativos.',
             'Los personajes fueron diseñados a partir de breves descripciones escritas.\nNo se utilizaron fotografías de las personas reales.\nCualquier diferencia con la realidad es involuntaria.',
           ] },   // negroDespues: segundos en negro al terminar el video (para comentarlo)   // la productora chica (logo de neón) que presenta el corto · presenta: false = sin intro
  // local: true = el video se elige de los archivos de la compu de la tele (botón 🎞️ en su pantalla de inicio; en Chrome/Edge queda recordado)
  // archivo: mp4 subido al repositorio (si pesa menos de 100 MB) · id: un video de YouTube · todo vacío/false = sin corto

  /* ---------- Música (ID del video de YouTube / YouTube Music) ----------
     El ID es lo que va después de "watch?v=" en el link.
     "inicio" = segundo desde el que arranca (opcional). */
  /* Volúmenes: los mp3 están emparejados por sonoridad medida (todos a −15 LUFS con su "volumen"); los de YouTube no se pueden
     medir desde acá: se emparejan de oído en el celu (🎚️ Calibraciones). El volumen general va en dB: 70 = −9 dB, 100 = 0 dB. */
  musica: {
    previa:       { lista: ['hXXeQhipizg', '1UjLFMg18cY', '2Vv5pkwpFzk', 'Wnn6M1nNiKQ'], nombre: 'Música de espera', credito: false,
                    nombres: [] },   // nombres: opcional, para verlos en el celu (ej. ['Tema A', 'Tema B', …]); vacío = «tema 1», «tema 2»…
                  // el último de la lista suena siempre entero: al terminar arranca la previa. Desde el celu: ⏭ Siguiente tema / ⏩ Saltar al último
                  // mientras llegan: los temas suenan uno tras otro, en rueda. No arranca sola: se lanza desde el celu (🎶 Música de espera).
    fotos:        { archivo: 'cancion-fotos.mp3', id: '0S_fTDauV34', volumen: 0.54, repetir: false, nombre: "You'll Be in My Heart (fotos)", credito: false },
                  // después de los créditos finales, entera y sin cortes: lo último del show. Suena desde el mp3 del repositorio (si no lo encuentra, desde YouTube).
                  //   Las fotos se eligen en la tele (📸 en su pantalla de inicio), desde una carpeta de esa compu: no se suben a ningún lado.
                  //   Caen como polaroids, en orden de nombre de archivo (foto01, foto02…). Los tiempos van en fotosEspera.
    cine:         { id: '6h2qMHjHGvo', nombre: 'Apertura de cine (Dolby Atmos)', inicio: 0, repetir: false, credito: false },   // completa (1:04), entra con la intro de estudio
    intro:        { id: 'zQdK6HLN2qI', nombre: 'Universal Pictures (100 años)' },
    presentacion: { id: '7EhnvUTkBZM', archivo: 'presentacion.mp3', volumen: 0.93, nombre: 'The Good, the Bad and the Ugly', inicio: 26.3, bucle: [67.65, 131.642], fundido: 0.15 },
                  // bucle: del 131,64 vuelve al 67,65 (la segunda vuelta del tema, medida en el audio) · fundido: segundos de mezcla en el salto
    ronda:        { id: 'usLbaOEjqV4', archivo: 'pregunta.mp3', nombre: 'Presentación de ronda (¿Quién quiere ser millonario?)', inicio: 8.19, bucle: [8.1857, 36] },   // solo el tramo del medio, en bucle
    pregunta:     { id: 'usLbaOEjqV4', archivo: 'pregunta.mp3', nombre: '100-1000 Questions', bucle: [8.1857, 36], revela: 49, salida: 18.5,
                    golpe: 48.9, pulso: 0.4345984, pulsoFase: 0.352 },
                  // golpe/pulso/pulsoFase (medidos en el audio: 138 pulsos por minuto, 64 pulsos por vuelta del bucle): con «⚡ Revelar ahora»
                  //   el tema entra en el próximo pulso directo al golpe de la respuesta (48,9), sin el pedazo de 2 s que se colaba antes
                  // salida: hasta este segundo, el tramo suena idéntico en la segunda pasada (36 a 46,3). Si pedís revelar
                  //   mientras suena el 8,2–18,5, salta al mismo punto de la segunda pasada sin que se note y la respuesta llega antes.
                  // archivo: suena desde el MP3 del repositorio (bucle exacto, sin hueco). Si no lo encuentra, usa el video de YouTube (id).
                  // bucle analizado del audio: el tramo se repite cada 27,8143 s (el 36,0000 es idéntico al 8,1857)
                  // bucle: [desde, hasta] → al llegar a "hasta" vuelve a "desde", así la pregunta dura lo que haga falta (acepta decimales: 35.2).
                  //   Se afina en el celu, en la pregunta (🔁 Bucle del tema), y después se copia acá.
                  // revela: al tocar Revelar sale del bucle y la respuesta aparece justo en ese segundo; después el tema sigue hasta el final y pasa a "datos"
                  // tension: (opcional) segundo en que la luz pasa a tensión; si no está, al final del bucle
    final:        { id: 'vScraQIhz4M', archivo: 'final.mp3', volumen: 1, nombre: "Let's Play for One Million!", bucle: [15.95, 51.952], periodo: 4.00025,
                    salto: 84.9, revela: 91.63, tension: 84.9, despues: 'tension' },
                  // despues: al terminar el tema (ya revelada la respuesta) sigue la música de tensión, no Spanish Flea.
                  //   Es la misma de la cuenta final: empalma sin corte. La luz, después del golpe, vuelve al rojo de tensión (guion.despuesFinal).
                  // última pregunta y desempates: al revelar, en el próximo latido del bucle salta al cierre del tema (84,9 s)
                  // y la respuesta cae en el golpe final (91,63 s), después del silencio. Con «Revelar ahora», 2 s antes del golpe
                  // bucle: el pulso de tensión se repite cada 4 s (periodo): al revelar salta a la última vuelta, así la respuesta cae en ≤ 6 s
                  // revela: el golpe del 54,1; después el tema sigue con su cierre final y pasa a los datos curiosos   // la última pregunta y el desempate
    tension:      { id: 'xznaPaJLwDw', nombre: 'No Time for Thoughts' },
    montana:      { archivo: 'montana.mp3', volumen: 1, nombre: 'In the Hall of the Mountain King (Grieg)', bucle: [9.57, 45.253], fundido: 0.15 },
                  // ronda de fotos: arranca desde el principio y repite el tramo 9,57 → 45,25 (mismo tema y nivel, la vuelta no se nota)
    datos:        { id: 'aBE9EQ7gXKI', nombre: 'Spanish Flea' },
    // sacada (no se usa en ningún momento): era la voz «Ladies and gentlemen». Para volver, sacale las dos barras.
    // anfitrionVoz: { id: 'q9C_euAFpW8', archivo: 'voz-presentacion.mp3', nombre: 'Voz: Ladies and gentlemen', inicio: 0, duracion: 21, fin: 19, velocidad: 0.9, pausa: 5 },
                  // archivo: el mp3 subido al repositorio (velocidad exacta, sin YouTube). Si no lo encuentra, usa el video (id). tono: 'grave' = más lenta y más grave
                  // velocidad: 0.9 = 10 % más lenta (los textos atados a voz: siguen en el segundo del video) · pausa: segundos en negro y en silencio entre la voz y el tema
                  // fin: en el segundo 19 del video termina la voz (los últimos 2 s son silencio)
                  // opcionales: fin: segundo en que se corta la voz · solape: segundos que se pisan voz y tema (0.3)
    anfitrion:    { archivo: 'entrada.mp3', volumen: 0.48, nombre: 'Going the Distance (Rocky, epic)', recorte: [7.01, 48.49], bucle: [67.77, 91.47], fundido: 0.15 },   // tu entrada
                  // bucle (contado ya recortado): después de la explosión repite 8 compases, así sigue sonando mientras hablás con el logo de fondo
                  // recorte: a los 7,01 s salta al 48,49 (mismo pasaje de la música, medido en el audio) para que la explosión llegue antes.
                  //   Los segundos de los textos y del golpe están contados con el tema ya recortado: la explosión queda en el 56,95.
    redoble:      { id: '',            nombre: 'A definir: redoble' },                 // suena en un segundo reproductor, arranca al instante
    respuesta:    { id: '',            nombre: 'A definir: golpe de respuesta' },      // al revelar; después pasa a "datos"

    ganador:      { id: '32C0ohT-JFU', nombre: 'We Are the Champions (Queen)' },   // arranca con "El ganador de El Ticket Dorado es…" y sigue con la explosión (tu toque)
    premios:      { id: '3GwjfUFyY6M', nombre: 'Celebration (Kool & The Gang)', volumen: 0.7 },   // mientras eligen los premios (se repite)
    enjuego:      { id: 'BuYf0taXoNw', archivo: 'premios.mp3', volumen: 0.71, nombre: "He's a Pirate (Piratas del Caribe)", bucle: [48.07, 114.453], fundido: 0.15 },
                  // bucle medido en el audio: el tramo del 48 se repite casi idéntico 66,383 s después; del 114,45 vuelve al 48,07 (antes volvía del final al principio y se notaba)
                  // mientras se dan vuelta los premios. Dura 2:35; si se termina, vuelve a empezar sin los 2,5 s de silencio del final
    ticket:       { id: '',            nombre: 'A definir: aparece el ticket dorado' },  // cuando aparece el ticket
    muletilla:    { id: '',            nombre: 'A definir: muletilla del ticket', inicio: 0 },   // fragmento corto para el botón 🎫 (vacío = campanas)
    gracias:      { id: '-QuVe-hjMs0', archivo: 'gracias.mp3', nombre: 'Cierre: palabras de agradecimiento', inicio: 17, recorte: [20.35, 22.45], bucle: [58.15, 124.36], fundido: 0.15, volumen: 0.43, credito: false },
                  // recorte: saltea los 2 s de silencio del 20,4 · bucle (contado ya recortado): sigue sonando lo que dure tu discurso   // suena más bajo (55 %) para hablar encima
    cierre:       { id: '0T-if-Vj2Xs', nombre: 'Créditos finales', credito: false, repetir: false },
                  // el rodillo va con la canción: "Fin" termina de salir justo cuando termina. Si el video sigue después de la música
                  // (silencio, imagen), poné en cierreCreditos.finCancion el segundo en que termina la música
  },

  /* ---------- Pistas a mano ----------
     Aparecen como botones en el celu (🎵 Pistas a mano) y suenan en la tele cuando las tocás,
     hasta que pases de pantalla o vuelvas a "Automático". */
  pistas: [
    { id: 'ZP69PLBqFUo', nombre: 'Hold the Line (Toto)' },
    { id: 'p3l7fgvrEKM', nombre: 'Freed from Desire (Gala)', inicio: 10 },
  ],

  /* ---------- Créditos finales ----------
     finCancion: segundo del video en que termina la música (null = el largo del video). "Fin" termina de salir ahí.
     segundos: duración del rodillo si la canción no llega a sonar */
  cierreCreditos: { finCancion: null, segundos: 45 },
  fotosTrasCreditos: 4,   // segundos después de terminar los créditos en que pasa sola a las fotos del año (null o -1 = no pasa sola)

  /* ---------- Telón e imagen ----------
     El telón se calcula en la placa de video (WebGL): pliegues de tela, vaivén de aire y los paños que se corren.
     movimiento: false = telón quieto · calidad: 'auto' (baja sola si la compu no llega), 'alta', 'media' o 'baja'
     cierraMs: cuánto tarda en cerrarse cuando termina el título · viejo: true = el telón dibujado de antes (sin WebGL) */
  telon: { movimiento: true, calidad: 'auto', cierraMs: 1500, viejo: false },
  imagen: { grano: false },   // true = puntitos sobre toda la imagen contra las franjas en los oscuros (en la tele se nota como ruido)

  /* ---------- Efectos de sonido generados por la app ----------
     false = apagado · true = como sonaba antes · un número = volumen (1 = como antes, 0.6 = más bajo).
     Hoy solo queda el del ticket dorado, más bajo. Para recuperar alguno, cambiá false por true. */
  efectos: {
    foto: 0.7,            // foto pixelada: aire y dos campanitas cuando sale la respuesta (la música de la ronda sigue sin cortarse)
    participantes: 0.5,   // un golpe seco con brillo dorado cuando aparece cada participante (0.5 = a mitad de volumen)
    ticket: 0.6,       // el ticket dorado: cuando aparece entre los premios, la explosión del ganador y el ticket que cruza la pantalla (🎫)
    apertura: false,   // golpes graves y aire de los avisos, los créditos, el título y las frases de tu entrada
    productora: 0.8,   // el cartel de neón «Bioingeniería Animation Studios»: zumbido de los tubos, chasquido al prender cada uno y un golpe chico
    tarjetas: false,   // cada tarjeta de "Cómo se juega" y cada premio que se da vuelta
    cuenta: false,     // cada puesto que se revela en la cuenta final
    respuesta: false,  // campanas al revelar cada respuesta
    ajuste: false,     // golpe cuando sumás puntos a mano
  },

  /* Al anunciar al ganador (la explosión), We Are the Champions sube dB decibeles y a los seg segundos vuelve a donde estaba.
     false = sin subida */
  ganadorSubida: { dB: 9, seg: 7 },
  /* Marcadores entre rondas: al terminar cada ronda, el celu pregunta si lo mostrás (con una ayuda de cómo viene la partida).
     false = como antes: el marcador sale siempre. El botón 🏆 sigue sirviendo para mostrarlo cuando quieras. */
  marcadoresOpcionales: true,
  /* Fotos de la canción de espera (segundos de la canción):
     desde: entran las fotos (antes suena sola, con la tele de la previa) · hasta: se acomodan todas juntas y quedan hasta el final.
     Entre desde y hasta se reparten parejas: con 18 fotos, unos 10 s cada una. */
  fotosEspera: { desde: 31, hasta: 214 },
  /* Mezcla al pasar de un tema de YouTube a uno de archivo (ej.: premios → palabras de cierre), en ms */
  mezclaMs: 2200,

  /* Después de revelar: segundos desde que cae la respuesta hasta que entra Spanish Flea (con un fundido corto).
     null = cuando termina el tema de la pregunta (unos 8,5 s: la respuesta cae en el 49 y el tema termina en el 57,5). Elegido: 6. */
  datosTras: 6,
  /* Cuánto dura el golpe de respuesta antes de pasar a la música de datos curiosos (ms) */
  respuestaMs: 4000,
  /* "⚡ Revelar ahora" (en el aviso que aparece al tocar Revelar): el tema salta a estos segundos antes del golpe de la respuesta */
  revelarAhoraSeg: 2,

  /* ---------- Calibraciones de fábrica ----------
     Lo que se copia en el celu con "📋 Copiar todas las calibraciones" (pegalo acá tal cual).
     Valen en cualquier celu que todavía no haya calibrado esa parte; si calibrás algo en el celu, manda lo del celu.
     (Calibradas el 05/11 con la v66) */
  calibraciones: {   // copiadas del celu el 09/12 (v122)
    volumenPorPista_dB: { ronda: 11, locu_voz: -6, corto: -8, cine: 4, intro: 3, anfitrion: 5, presentacion: 3, enjuego: -2, pregunta: 5, final: 12,
      gracias: 2, pista0: -3, pista1: -3, tension: -3, datos: -3, anfitrionVoz: -3, ganador: -2, cierre: -3, avisos: -3, locu_cuenta: 4, previa: 5 },
    ritmo: { bpm: 128, fase: 0.273, ajuste: 0 },
    efectosMarcados: { id: 'p3l7fgvrEKM', t: [62.74, 89.71, 105.99, 119.48, 123.2, 134.37, 149.25] },
    frasesMarcadas: {
      cuenta: [9.75, 12.73, 16.13, 18.89, 24.03, 26.74, 31.71, 36.29, 41.09],
      voz: [3.21, 7.44],
      avisos: [0.26, 9.38, 16.54, 23.16, 33.04, 41.33, 46.25, 55.56, 66.21, 73.73, 76.97],
    },
    bucleAjustado: {},   // el ajuste del celu (pregunta 6,5 → 34,5) era para YouTube: con el mp3 el bucle va exacto en 8,19 → 36
    demoraRevelarMs: 0,
    volumenGeneral: 70,
    aclaraciones: {   // tus notas por momento (las del cuadro 📝 del celu)
      previa: 'Volumen tele: 12',
      presentador: 'Para hablar de los participantes, pasar a la siguiente.',
      'pregunta:2:8': 'Última pregunta de la noche',
      'presentacion:0': 'Recibamosla a ella, ingeniera biomédica, desde San Luis. Es la vigente campeona de la edición 2025. ¿Podrá repetir la hazaña? Con ustedes, Paulina.',
      'presentacion:1': 'Ella es ingeniera biomédica recientemente recibida. Viene de salir segunda en la trivia 2025 tras perder el desempate. Disfruta de la paz de su San Antonio querido, y aunque no quiere vernos la cara fuera del trabajo, hoy está acá por la revancha. Con ustedes, Carolina.',
      'presentacion:2': 'Es el primer técnico de bioingeniería del servicio, el más antiguo del equipo. Con sus manos ha salvado cientos de dispositivos. ¿Podra imponer su experiencia y hacerse con la victoria? Con ustedes, Lucas.',
      'presentacion:3': 'Llega el turno del coscoíno. Con una moto, él se recorrería todas las clínicas en un día. La última vez llegó diciendo que en una semana levantaba el hospital y se fue de acá con tan solo una vela. ¿Será que este año puede mejorar su nivel? ¿Logrará hacerse con la victoria? Con ustedes, Tomás.',
      'presentacion:4': 'Por último, llega el turno del más reciente ingreso. Se perdió medio año y hoy tiene que dar las mismas respuestas ¿Será capaz de suponer lo que no sabe? ¿Podrá competir a la altura de los más experimentados? Tiene la suerte de principiante de su lado, con ustedes, Nicolás.',
    },
  },

  /* Volumen durante la presentación de premios: al entrar, y después de cada premio (el último vale para el ticket). Al salir vuelve al de antes. */
  enjuegoVolumen: { titulo: 40, tapados: 40, premios: [45, 50, 55, 60, 65], ticket: 70 },   // el ticket sube a 100 un segundo antes de aparecer

  /* Bucle con YouTube (solo si una canción con bucle no tiene archivo): true = se pasan la canción entre los dos reproductores */
  bucleApoyo: true,
  bucleAnticipo: 120,

  /* Al salir de una pregunta, lo que venía sonando se apaga en este tiempo (ms) y recién después arranca lo siguiente.
     La pantalla baja a negro junto con la música y lo nuevo aparece con su tema (igual con los fundidos de más abajo). */
  desvanecerMs: 3500,

  /* Qué música suena en cada momento (nombres de la lista de arriba, o null = silencio) */
  momentos: {
    previa: null,              // al reiniciar: silencio. La música de espera se lanza desde el celu
    cine: 'cine',
    intro: 'intro',
    presentamos: 'presentacion',  // arranca con el título "Presentamos a los contendientes"
    presentacion: 'presentacion',
    contendientes: 'presentacion', // todos juntos al final de la presentación
    presentador: 'anfitrion',
    enjuego: 'enjuego',       // presentación de premios (si está vacío, sigue la que venía)
    enjuegoTicket: 'enjuego', // cuando aparece el ticket dorado sigue la misma (Piratas del Caribe)
    reglas: 'presentacion',
    ronda: 'ronda',           // el tema de las preguntas, solo el tramo del medio; la pregunta lo arranca de nuevo desde el principio
    pregunta: 'pregunta',     // cuando hacés la pregunta
    pizarras: 'pregunta',     // mientras escriben sigue la misma (no se reinicia)
    tension: 'pregunta',      // sigue la misma: la música de tensión queda para la cuenta final
    revelado: 'datos',        // después del golpe de respuesta: datos curiosos
    marcador: 'datos',
    cuenta: 'tension',        // cuenta final, del último al segundo
    ganador: 'ganador',       // We Are the Champions: desde el suspenso hasta el festejo
    premios: 'premios',
    gracias: 'gracias',       // tus palabras de cierre
    cierre: 'cierre',
    fotos: 'fotos',           // después de los créditos: la canción con las fotos del año
  },

  /* Intro: milisegundo de la fanfarria en que aparece el título (con Universal, el 15) */
  intro: { titulo: 15000, salida: null },   // salida: segundo de la fanfarria en que pasa sola a tu entrada (null = cuando termina)

  /* ---------- Lámparas ----------
     Nombre → ID de Tuya. Los mismos IDs tienen que estar en TUYA_DEVICE del intermediario (separados por coma).
     En el control elegís si se usa una, la otra o todas juntas. */
  /* Repaso antes de empezar: aparece en el celu, en la previa, para ir tildando (se borra al reiniciar la partida) */
  repaso: [
    'Apagar todas las luces que no se usan',
    'Apagar las luces del arbolito',
    'Volumen de la tele en 12',
    'Abrir la ventana del balcón',
    'Video del corto elegido en la tele',
    'Carpeta de fotos elegida en la tele',
    'Mouse corrido fuera de la pantalla',
    'Volumen de la notebook en 100',
    'Abrir «Luces Trivia» en la notebook (la ventana negra de las luces)',
    'Preparar las golosinas',
  ],

  /* Pantalla de espera "Gala" (previa): texto de arriba y frases que se van sucediendo (unos 7 s cada una) */
  gala: {
    arriba: 'Esta noche',
    frases: ['Enseguida comenzamos', 'Tené tus provisiones a mano'],
  },

  lamparas: {
    techo: 'eba75b70df50a7545c9thx',
    // tira LED detrás del sillón, en "DP Instruction" (funciones reales en formato texto).
    //   modo 'dp'   → color, blanco, escenas y fundidos nativos (requiere la tira en modo DP en Tuya)
    //   modo 'vivo' → solo la orden en vivo (usar si la volvés a "Standard Instruction")
    //   escenas: false → sin escenas (si las escenas no le andan, los fundidos usan la orden en vivo)
    //   vMin1000: brillo mínimo (0-1000) para que no se apague en los looks muy oscuros
    //   Es solo RGB: los blancos se arman con color (si algún día tuviera canal blanco: blanco: true)
    tira:  { id: 'eb65b658340d7685eatgz1', modo: 'dp', vMin1000: 10, escala: 0.7 },   // detrás de la tele: escala baja su brillo en todos los looks (1 = igual que el techo)
    // aparte: no sigue los looks del show; solo se apaga cuando bajan las luces (la previa baja la luz o arranca la apertura)
    //   y se vuelve a prender cuando terminan los créditos (con el color y brillo que tenía)
    mesa:  { id: 'ebb6f2f558f79e0904r5zs', aparte: true, nombre: 'Comedor - Mesa', apagaEn: 'bajaLuz', prendeEn: 'finCreditos' },
  },

  /* ---------- Luces (Tuya directo) ----------
     Si querés que una lámpara haga algo distinto en un look, agregale una variante con su nombre:
       ej.  escenario: { tipo: 'color', h: 230, s: 75, brillo: 12, tira: { h: 280, brillo: 30 } }
       o    tira: { apagar: true } para que en ese look la tira se apague.
     Cada "look" es un estado de la lámpara del techo:
       tipo 'color'  → h: tono 0-360 (0 rojo, 40 dorado, 120 verde, 220 azul, 280 violeta), s: saturación 0-100, brillo 1-100
       tipo 'blanco' → brillo 1-100, calidez 0-100 (0 = cálido, 100 = frío)
       tipo 'efecto' → modo 'respirar' (fundido entre colores) o 'salto' (cambio brusco),
                       colores: [[h, s, brillo], ...], paso: segundos por color (0.1 a 10; la tele usa el mismo ritmo)
       respaldo: escena de SmartThings que se usa si Tuya falla ('tension', 'festejo' o 'normal')
     La pantalla se tiñe del mismo color y se oscurece cuando la luz baja. */
  looks: {
    // transicion: segundos que tarda la lámpara en llegar a este look (fundido suave). Sin transicion = cambio inmediato.
    // calidez = el "tono" de la app de la lámpara (misma escala, 0 cálido · 100 frío): 70 como en la cena
    sala:      { tipo: 'blanco', brillo: 60, calidez: 70, transicion: 2, respaldo: 'normal' },
    salaInicio: { tipo: 'blanco', brillo: 60, calidez: 70, transicion: 2, respaldo: 'normal', tira: { apagar: true } },   // llegada: techo de sala, tira apagada
    ambiente:  { tipo: 'color', h: 30, s: 80, brillo: 16, transicion: 4, respaldo: 'normal' },          // previa: cálido y tenue
    oscuro:    { tipo: 'color', h: 225, s: 90, brillo: 2, respaldo: 'tension' },     // casi negro azulado: antes de un golpe
    escenario: { tipo: 'color', h: 230, s: 75, brillo: 12, transicion: 0.8, respaldo: 'normal' },     // azul tenue de presentación
    azul:      { tipo: 'color', h: 220, s: 85, brillo: 30, transicion: 1.5, respaldo: 'normal' },     // mientras se lee la pregunta
    pizarras:  { tipo: 'color', h: 28, s: 85, brillo: 20, respaldo: 'normal' },      // ámbar tenue mientras escriben
    tension:   { tipo: 'efecto', modo: 'respirar', colores: [[0, 100, 55], [0, 100, 6]], paso: 1.2, respaldo: 'tension' },
    dorado:    { tipo: 'color', h: 38, s: 95, brillo: 100, respaldo: 'festejo' },    // el golpe de la respuesta
    flash:     { tipo: 'blanco', brillo: 100, calidez: 60, respaldo: 'festejo' },    // destello corto
    noche:     { tipo: 'color', h: 232, s: 90, brillo: 7, respaldo: 'tension' },       // azul de noche para los reflectores de la intro
    pulso:     { tipo: 'color', h: 30, s: 85, brillo: 45, respaldo: 'normal' },       // destello cálido con cada crédito
    foco:      { tipo: 'blanco', brillo: 75, calidez: 25, respaldo: 'normal', tira: { tipo: 'color', h: 38, s: 90, brillo: 55 } },   // foco blanco (ya no se usa en tu entrada)
    // Tu entrada. tele: 'ritmo' = la tele no copia la lámpara: hace su propio juego, clavado al bombo del tema.
    latido:      { tipo: 'efecto', modo: 'respirar', colores: [[355, 85, 14], [355, 85, 1]], paso: 0.94, respaldo: 'tension', tira: { colores: [[352, 90, 30], [352, 90, 3]] } },        // carmesí que late lento
    latidoRapido: { tipo: 'efecto', modo: 'respirar', colores: [[8, 90, 22], [8, 90, 1]], paso: 0.47, respaldo: 'tension', tira: { colores: [[10, 95, 45], [10, 95, 4]] } },   // late al doble: "con ustedes…"
    estroboHost: { tipo: 'efecto', modo: 'salto', colores: [[0, 0, 100], [0, 0, 0]], paso: 0, respaldo: 'festejo', tele: 'ritmo' },
    // Paleta cálida (dorado, ámbar, carmesí): la tira ahora está detrás de la tele y tiene que acompañar lo que se ve.
    fiestaHost:  { tipo: 'efecto', modo: 'salto', colores: [[42, 95, 40], [22, 95, 36], [48, 85, 42], [355, 85, 32]], paso: 0.94, respaldo: 'festejo', tele: 'ritmo',
                   tira: { modo: 'respirar', colores: [[40, 90, 55], [20, 95, 35]], paso: 0.94 } },   // fiesta sin encandilar
    contraluz:   { tipo: 'color', h: 20, s: 90, brillo: 4, respaldo: 'festejo', tele: 'ritmo',
                   tira: { tipo: 'efecto', modo: 'salto', colores: [[42, 95, 85], [18, 95, 70], [48, 85, 90], [355, 90, 60]], paso: 0.47 } },   // techo casi apagado, la tira detrás de la tele
    fiestaDorada: { tipo: 'efecto', modo: 'salto', colores: [[38, 95, 40], [15, 95, 40], [355, 95, 40], [45, 90, 40]], paso: 0.94, respaldo: 'festejo', tele: 'ritmo', tira: { modo: 'respirar', colores: [[44, 85, 55], [30, 95, 40]], paso: 0.94 } },
    barrido:     { tipo: 'efecto', modo: 'respirar', colores: [[42, 95, 40], [8, 90, 34]], paso: 0.94, respaldo: 'festejo', tele: 'ritmo', tira: { modo: 'respirar', colores: [[40, 90, 55], [12, 90, 40]], paso: 0.94 } },   // dorado ↔ carmesí
    destello:  { tipo: 'efecto', modo: 'salto', colores: [[42, 90, 100], [0, 0, 100]], paso: 0.15, respaldo: 'festejo' },  // celebración corta
    apagado:   { tipo: 'apagado' },   // apaga todo; el look siguiente las vuelve a prender solo
    magiaTicket: { tipo: 'efecto', modo: 'respirar', colores: [[0, 0, 100], [42, 95, 100], [30, 100, 55], [48, 60, 100], [38, 95, 75]], paso: 0.3, respaldo: 'festejo',
                   tira: { modo: 'salto', colores: [[42, 95, 100], [0, 0, 0], [30, 100, 100], [0, 0, 0], [48, 70, 100], [0, 0, 0]], paso: 0.15 } },   // aparece el ticket dorado: destellos dorados y blancos
    estrobo:   { tipo: 'efecto', modo: 'salto', colores: [[0, 0, 100], [0, 0, 0]], paso: 0, respaldo: 'festejo' },   // titila lo más rápido posible, 100 ↔ 0
    flashUnico: { tipo: 'flashUnico', ms: 40, lamparas: ['techo'], respaldo: 'festejo' },   // un solo destello blanco frío (solo techo) y vuelve a lo que había
    calido:    { tipo: 'color', h: 32, s: 75, brillo: 26, transicion: 2, respaldo: 'normal' },   // reglas y premios en juego: tenue
    datos:     { tipo: 'color', h: 34, s: 55, brillo: 55, transicion: 2, respaldo: 'normal' },   // después de la respuesta, con la música de datos curiosos: cálido y con luz
    fotos:     { tipo: 'blanco', brillo: 90, calidez: 55, transicion: 2, respaldo: 'normal' },   // entrega de premios: blanco cálido y fuerte, para las fotos
    gracias:   { tipo: 'color', h: 36, s: 45, brillo: 75, transicion: 2.5, respaldo: 'normal' },  // palabras de agradecimiento: cálido y luminoso
    fiesta:    { tipo: 'efecto', modo: 'salto', colores: [[42, 95, 85], [26, 95, 75], [48, 80, 90], [10, 90, 65]], paso: 0.6, respaldo: 'festejo', tira: { modo: 'respirar', colores: [[40, 90, 60], [24, 95, 40]], paso: 1.2 } },   // festejo dorado (sin arcoíris)
  },

  /* Guion de luces: qué look va en cada momento.
     Un nombre de look, o una secuencia [[ms, look], ...] donde ms es cuándo se tiene que VER la luz desde que tocás el botón.
     La app la dispara antes según la "demora de la lámpara" que configures en el control. */
  guion: {
    previa: 'salaInicio',    // al reiniciar la partida queda la luz de sala (tira apagada), lista para la previa
    presentamos: [[0, 'apagado'], [5200, 'escenario']],   // a oscuras mientras baja tu tema y, cuando entra la música western, azul de escenario
    // cine: lo arma la app sola (baja la luz y un pulso por crédito). Para personalizarlo, agregá cine: [[ms, look], ...]
    corto: 'apagado',        // durante el corto, todo apagado (la apertura de cine después las vuelve a prender)
    intro: [[0, 'apagado'], [14900, 'magiaTicket'], [18500, 'dorado'], [20000, 'calido']],   // fanfarria a oscuras; con el ticket dorado (seg. 15), destellos dorados
    presentacion: [[0, 'flash'], [650, 'escenario']],           // destello con cada participante
    contendientes: [[0, 'oscuro'], [1650, 'flash'], [2250, 'fiesta']],   // aparecen a oscuras y explota el festejo
    // presentador: lo arma la app según tus textos (oscuro → latido → latido rápido en "con ustedes…")
    // presentadorGolpe: lo arma la app: 2 compases de estrobo y después frases de 4 compases que van cambiando
    //   (las frases se eligen en presentador.frases), con un compás de estrobo cada 8
    reglas: 'calido',        // cálido y tenue; cada regla que se da vuelta tira un pulso de luz
    enjuego: 'calido',       // premios en juego: pulso con cada premio; destello y dorado con el ticket
    ronda: 'sala',
    // { fade: look, de, a, ms }: la luz se va apagando suave (una sola orden, la lámpara hace el fundido; máx. 10 s)
    pregunta: { fade: 'azul', de: 55, a: 32, ms: 10000 },   // antes 36 → 12: ahora la sala queda con más luz
    pizarras: null,           // null = no cambia: sigue la luz que venía
    tension: 'tension',
    redoble: 'oscuro',        // cae la luz durante el redoble...
    revelado: 'dorado',       // ...y explota justo con la respuesta (vuelve a brillar)
    despues: 'datos',         // para los datos curiosos (a los segundos que marques en el control): más luz
    despuesFinal: 'tension',  // en la última pregunta y los desempates: después del golpe dorado vuelve a la tensión
    marcador: 'sala',
    cuenta: 'oscuro',
    ganadorRedoble: 'oscuro',
    ganador: 'fiesta',
    premios: 'fotos',        // luz fuerte para sacar fotos
    gracias: 'gracias',
    cierre: 'ambiente',      // durante los créditos; cuando termina el rodillo vuelve la luz de sala (look 'sala')
    fotos: null,             // fotos del año: no toca las luces (queda la luz de sala que se prendió al terminar los créditos)
  },

  /* Velocidad de las escenas de las luces: segundos por cada punto de velocidad de Tuya (calibrado con la tira: velocidad 5 ≈ 6 s).
     Si los efectos salen más lentos de lo pedido, subilo un poco; si salen más rápidos, bajalo. */
  escalaEscena: 0.065,

  /* La pregunta aparece estos milisegundos después de que arranca su música (la de "¿Quién quiere ser millonario?") */
  entradaPregunta: 4500,
  /* El número de la pregunta entra antes que el texto (si no se pone, 1,5 s antes: 3000) */
  entradaNumero: 3000,

  /* Fotos: 'duotono' (todas con el mismo tratamiento dorado, para que fotos muy distintas queden como un set), 'byn' o 'color' */
  fotos: { estilo: 'duotono' },

  /* ---------- Participantes ----------
     foto: archivo subido al repositorio, por ejemplo 'fotos/paulina.jpg'. Si no hay foto, muestra las iniciales.
     genero: 'f' o 'm' (para decir "ganadora" o "ganador").
     apodo: opcional, aparece chico debajo del nombre (si no, aparece el puesto).
     guion: lo que vas a contar antes de decir el nombre; lo ves en el celu como ayuda (no sale en la tele).
     ⚠️ Edades FICTICIAS: reemplazar. */
  jugadores: [
    { nombre: 'Paulina', titulos: 1, foto: '', genero: 'f', edad: 25, rol: 'Auxiliar ingeniera biomédica', antiguedad: '2 años en Bioingeniería', frase: '', apodo: 'Campeona 2025', guion: "Recibamos a ella, que llega desde San Luis, ingeniera biomédica, 25 años. Es la vigente campeona de la edición 2025: ganó el desempate y se llevó la victoria. ¿Podrá repetir la hazaña? Con ustedes, Paulina." },
    { nombre: 'Carolina', foto: '', genero: 'f', edad: 26, rol: 'Auxiliar ingeniera biomédica', antiguedad: '2 años en Bioingeniería', frase: '', apodo: 'Subcampeona 2025', guion: "Ella es ingeniera biomédica. Disfruta de la paz de su San Antonio querido, y aunque no quiere vernos la cara fuera del trabajo, hoy está acá por la revancha: viene de salir segunda en la trivia 2025 tras perder el desempate. Este año va por la victoria. Con ustedes, Carolina." },
    { nombre: 'Lucas',    foto: '', genero: 'm', edad: 29, rol: 'Técnico electrónico',          antiguedad: '2 años en Bioingeniería', frase: '', apodo: 'El más antiguo del equipo', guion: "Es el primer técnico de bioingeniería del servicio, el más antiguo del equipo. Con sus manos ha salvado cientos de dispositivos. Dice venir más preparado. ¿Le alcanzará esto para ganar? Con ustedes, Lucas." },
    { nombre: 'Tomás',    foto: '', genero: 'm', edad: 28, rol: 'Técnico electrónico',          antiguedad: '2 años en Bioingeniería', frase: '', apodo: 'El coscoíno', guion: "Llega el turno del coscoíno. Con una moto, él se recorrería todas las clínicas en un día. La última vez llegó diciendo que en una semana levantaba el hospital y se fue de acá con tan solo una vela. ¿Será que este año puede mejorar su nivel? Con ustedes, Tomás." },
    { nombre: 'Nicolás',  foto: '', genero: 'm', edad: 23, rol: 'Pasante',                      antiguedad: 'En Bioingeniería desde septiembre de 2026', frase: '', apodo: 'El ingreso más reciente', guion: "Por último, llega el turno del más reciente ingreso. Se perdió todo el año y hoy tiene que dar las mismas respuestas ¿Será capaz de suponer lo que no sabe? ¿Podrá competir a la altura de los más experimentados? Tiene la suerte de principiante de su lado, con ustedes, Nicolás." },
  ],

  /* Presentación de contendientes: contás sus datos y, al decir el nombre, tocás el botón.
     El nombre aparece con su sello y a los ms se va, para dejar la pantalla limpia. estilo: 'fotos' = la versión anterior */
  presentacion: { ms: 3000 },

  /* Presentador: entra después de la intro y antes de presentar a los contendientes */
  presentador: {
    nombre: 'Lautaro', foto: '', rol: 'Responsable de Bioingeniería', antiguedad: 'En Bioingeniería desde 2021', frase: '',
    // Lo que aparece a oscuras mientras entrás, estilo tráiler. Cada texto entra en un segundo de:
    //   voz: la voz de presentación (0 a 21) · tema: el video del tema (el segundo que ves en YouTube; arranca en el 10)
    // dura: segundos que queda si el siguiente tarda (6 por defecto). El último queda hasta el golpe.
    // En el celu, arriba, ves el segundo de la voz y del tema mientras suenan: así lo ajustás fino.
    textos: [
      // tema: segundo del tema ya recortado (el que ves en el celu mientras suena). La voz "damas y caballeros" ahora va en la apertura.
      { texto: 'Llegó como pasante en 2021', tema: 3, dura: 7.5 },
      { texto: 'Hoy dirige el mejor departamento de Bioingeniería de Córdoba', tema: 11.5, dura: 8.5 },
      { texto: 'Conoce cada equipo del inventario', tema: 21.5, dura: 7.5 },
      { texto: 'Esta noche, solo él sabe todas las respuestas', tema: 30.5, dura: 8.5 },
      { texto: 'Y viene a encontrar al que más sabe de Bioingeniería', tema: 40.5, dura: 8.5 },
      { texto: 'Con ustedes', tema: 51 },
    ],
    // Golpe de entrada: siempre automático, en este segundo del tema (en automático y a mano; no hay botón). null = a mano.
    golpeTema: 56.95,
    reflectoresAntes: 0.5,
    reflectoresDerecha: 5,
    entradaMetros: 4,        // a cuántos metros a la derecha de la tele entrás: todos los reflectores apuntan hacia ahí
    pantallaMetros: 1.4,     // ancho de la tele en metros (para calcular el ángulo)
    apagonAntes: 1.5,        // (antes 3) segundos antes del golpe en que se apaga todo (tele y luces) para que entres a oscuras; 0 = sin apagón   // segundos que los reflectores quedan a la derecha después del golpe
    logoTras: 7,             // segundos después del golpe en que aparece el logo   // segundos antes del golpe en que los reflectores van al costado derecho (por donde entrás)
    // Qué aparece en el golpe: 'logo' (el logo de la trivia, como en la tele) o 'nombre' (tu nombre y foto)
    revelar: 'logo',
    logoArriba: 'Segunda edición',
    golpeAuto: 0,   // ms: si es mayor que 0, el golpe de entrada sale solo a ese tiempo (si no lo tocás antes)
    // Ritmo del tema para que la tele destelle en el bombo. Lo más fácil: calibrarlo en el ensayo desde el celu (🥁 Calibrar).
    // fase: segundo del video en que cae un golpe (lo da la calibración). Sin fase, el compás arranca cuando tocás el golpe.
    ritmo: { bpm: 81, fase: null },   // Going the Distance: ~81 bpm (calibralo en el ensayo con 🥁)
    // Después del golpe: juegos de luces de 4 compases cada uno, en este orden (se repiten ~1 minuto)
    frases: ['fiestaHost', 'contraluz', 'fiestaDorada', 'barrido'],
    // Efectos marcados a mano (segundos del video del tema). Se marcan en el ensayo desde el celu (🎯 Marcar efectos):
    // en cada uno, un compás de estrobo antes y en la marca explota (confeti) y cambia el juego de luces.
    // Vacío = como antes: el efecto sale solo cada 8 compases. Lo que marques en el celu manda sobre esto.
    acentos: [],
    // marcaDemora: { celu: 0.25, pantalla: 0.08 },   // segundos que se descuentan a cada toque (demora de la red + reacción)
  },

  /* ---------- Lo que está en juego ----------
     Después de las reglas: se dan vuelta los premios de a uno y al final aparece el ticket dorado.
     foto: opcional ('premios/archivo.jpg' subido al repositorio) · detalle: opcional, una línea */
  premiosEnJuego: [
    // icono: 'vela', 'tabla', 'mate', 'bateria', 'dados', 'libro', 'vino', 'cafetera', 'regalo' (o foto: 'premios/archivo.jpg')
    { nombre: 'Vela aromática', icono: 'vela' },
    { nombre: 'Tabla de madera HI', icono: 'tabla' },
    { nombre: 'Matermo', icono: 'mate' },
    { nombre: 'Power bank', icono: 'bateria' },
    { nombre: 'Juego de mesa', icono: 'dados' },
  ],
  /* Botón 🎫 del celu: lo tocás antes de decir "el ticket dorado" y aparece en la tele con su sonido, en cualquier momento.
     ms: cuánto dura · luz: false para que el techo no destelle */
  muletilla: { ms: 3600, luz: true },
  /* Cierre: foto del equipo (subila al repositorio) */
  gracias: { foto: '', titulo: 'Gracias', texto: 'por otro año increíble' },

  ticketDorado: {},   // el diseño del ticket (sin beneficios ni número)

  /* ---------- Puntajes ----------
     comun: opción múltiple y ¿Quién dijo? · aprox: el más cerca en aproximación · exacto: si alguno acierta exacto en aproximación
     ajuste: de a cuánto suman o restan los botones de puntos a mano en el celu.
     Cada pregunta puede tener su propio valor: puntos: 150 (y en aproximación también exacto: 400). */
  puntos: { comun: 100, aprox: 150, exacto: 200, ajuste: 100 },

  /* Título que presenta a los participantes: corte seco de tu tema, segundos a oscuras (corte) y entra la música western */
  presentamos: { titulo: 'Presentamos a los participantes' },
  tituloShow: false,   // la pantalla del título del show antes de presentar (ahora el logo ya queda de fondo después de tu golpe)
  fundidos: { intro: 2500, presentamos: 5000, enjuego: 2000, espera: 3000 },   // enjuego: negro y silencio antes de «Lo que está en juego» (era 4 s)   // espera: la música de espera se apaga en 3 s al comenzar la previa   // intro: la pantalla se apaga 2,5 s antes de las palabras de cine y el telón
  //   // ms en que baja la música al entrar a esa parte, antes de que arranque la nueva

  /* ---------- Presentación del programa ----------
     Va después de tu golpe de entrada, antes de "Presentamos a los contendientes". Cada toque del celu saca la frase siguiente. */
  /* NOTA (no sale en pantalla): ideas para decir en vivo con el logo de fondo y el Rocky en bucle.
     Para volver a mostrarlas como placas: activo: true. */
  programa: {
    activo: false,
    frases: [
      'Un programa que premia el conocimiento',
      'La memoria',
      'El sentido común',
      'Y el criterio',
      'Un programa lleno de emociones',
      'Lleno de premios',
      'Y con un ticket dorado en juego',
    ],
  },

  /* ---------- Reglas ----------
     La primera línea (cuántas preguntas hay de cada tipo) la arma la app sola. */
  // Se muestran como tarjetas que se dan vuelta de a una (un toque por regla). La primera (rondas y preguntas) la arma la app.
  // icono: 'marcador', 'pizarra', 'estrella', 'diana', 'ticket', 'corona', 'reloj', 'silencio', 'celular', 'salida', 'sonido', 'rondas', 'regalo'
  reglasTitulo: 'Cómo se juega',   // el título de esta parte (va más allá de las reglas: rondas, puntaje, desempate)
  reglas: [
    // El I lo arma la app sola con las rondas y preguntas que se juegan ("El juego consta de tres rondas y 19 preguntas.").
    // Los puntajes y las reglas de cada ronda van en su presentación (rondas → reglas).
    { icono: 'pizarra', texto: 'En la pizarra solo se puede escribir la respuesta de la pregunta en curso.' },
    { icono: 'ticket',  texto: 'En caso de finalizar con empate en cualquier puesto, se resuelve con una pregunta de aproximación.' },
  ],

  /* ---------- Rondas y preguntas ----------
     tipo 'opciones' → opciones: [...], correctas: [índices desde 0]. Sin opciones = respuesta abierta (usa "respuesta").
     tipo 'quien'    → mensajes: [{ texto, hora }], respuesta: quién lo dijo, imagen: opcional ('img/archivo.jpg').
     tipo 'aprox'    → respuesta: número.
     nota: dato curioso para comentar al revelar (lo ves solo vos en el celu, y opcionalmente en la tele con mostrarNota: true).
     ⚠️ Preguntas de la trivia 2025, como base. */
  rondas: [
    {
      // FOTO PIXELADA: la foto arranca muy pixelada y con Siguiente se aclara un nivel. En cada nivel, el que se anima
      // escribe y da vuelta la pizarra; si alguno acierta, gana los puntos de ese nivel y se revela la foto nítida.
      // Fotos: carpeta "fotos" del repositorio, con los nombres foto1.jpg … foto6.jpg (en minúscula).
      titulo: 'Foto pixelada',
      tipo: 'pixel',
      activa: true,
      musica: 'montana',               // suena toda la ronda, sin cortarse entre fotos (ver musica.montana)
      niveles: [10, 18, 24],           // cuadraditos a lo ancho en cada nivel: 10 muy pixelada · 24 se adivina la forma
      puntosNivel: [300, 200, 100],    // lo que vale acertar en cada nivel
      descuento: 50,                   // respuesta incompleta: cada toque de más en el celu le descuenta esto
      reglas: [                        // salen en la presentación de la ronda
        'La foto se aclara por niveles: acertar vale 300, 200 o 100 puntos según el nivel.',
        'Se pide familia, marca y modelo. Si falta algún dato, se descuentan puntos.',
        'El que se anima escribe y da vuelta la pizarra. Si se equivoca, queda afuera de esa foto.',
      ],
      preguntas: [
        { imagen: 'fotos/foto1.jpg', texto: '¿Qué equipo es?', respuesta: 'Monitor multiparamétrico Feas' },
        { imagen: 'fotos/foto2.jpg', texto: '¿Qué equipo es?', respuesta: 'Incubadora Medix PC305' },
        { imagen: 'fotos/foto3.jpg', texto: '¿Qué equipo es?', respuesta: 'Centrífuga Presvac DCS-16RTV' },
        { imagen: 'fotos/foto4.jpg', texto: '¿Qué equipo es?', respuesta: 'Cama eléctrica Stryker SV-2' },
        { imagen: 'fotos/foto6.jpg', texto: '¿Qué equipo es?', respuesta: 'Monitor Mindray ePM 12' },
      ],
    },
    {
      titulo: 'Opción múltiple',
      tipo: 'opciones',
      reglas: ['Cada acierto suma 100 puntos.'],
      preguntas: [
        { texto: '¿Quién fue la persona que más tickets realizó a Bioingeniería en 2026?',
          opciones: ['Natalia Gutierrez (Qx)', 'Verónica Aliendro (Guardia)', 'Yanina Gonzalez (Internación y UTIN)', 'Roxana Zalazar (UTIA)'], correctas: [3],
          nota: 'Ranking: 1° Roxana Zalazar (UTIA), 2° Natalia Gutierrez (Qx), 3° Verónica Aliendro (Guardia), 4° Yanina Gonzalez (Internación y UTIN).' },
        { texto: '¿Qué marca tiene más equipos activos en el hospital?',
          opciones: ['Mindray', 'B. Braun', 'Fresenius Kabi', 'Covidien'], correctas: [1],
          nota: '145 equipos B. Braun, seguida de Mindray con 110.' },
        { texto: '¿Cuántos POEs tiene Bioingeniería? Menciónelos.',
          opciones: ['2', '3', '4', '5'], correctas: [1],
          ciclo: [100, 50, 0, 150],   // puntaje a mano en el celu: cada toque pasa al siguiente (100 → 50 → 0 → 150 → 100…)
          nota: 'Tres: movimientos de equipo, mantenimiento preventivo (MP) y mantenimiento correctivo (MC).' },
      ],
    },
    {
      titulo: '¿Quién dijo?',
      tipo: 'quien',
      reglas: ['Cada acierto suma 100 puntos.'],
      preguntas: [
        { mensajes: [{ texto: 'Quedó en funcionamiento pero casi segura que va a dejar de funcionar apenas la muevan un poco', hora: '19:36' }],
          respuesta: 'Carolina' },
        { mensajes: [{ texto: 'Muchas gracias a todo el equipo realmente, re lindo grupo y experiencia! Me sirvió para saber en dónde me encuentro y que trabajar. Que tengan muy felices fiestas!! 🎄🥂', hora: '15:21' }],
          respuesta: 'Ignacio (PPS)', nota: 'Ignacio Riachi, al terminar su PPS.' },
        { mensajes: [
          ...Array(12).fill({ texto: '🚫 Se eliminó este mensaje.', hora: '12:01' }) ],
          respuesta: 'Carolina', nota: 'El 11 de febrero: 12 mensajes seguidos, todos borrados a las 12:01.' },
        { mensajes: [{ texto: 'Voy a borrar las preguntas boludas para no salir en la trivia del año que viene', hora: '15:21' }],
          respuesta: 'Tomás', nota: 'No le funcionó.' },
      ],
    },
    {
      titulo: 'Aproximación',
      tipo: 'aprox',
      reglas: [
        'La respuesta más cercana suma 150 puntos, ya sea por arriba o por abajo.',
        'La respuesta exacta suma 200 puntos.',
        'Si dos quedan igual de cerca, suman los dos.',
      ],
      preguntas: [
        { texto: '¿Cuántos incidentes fueron realizados a Bioingeniería en el año 2026, contando todas las sedes?', respuesta: 2117,
          nota: 'En 2025 fueron 2114. (Hasta el 04/12, sin contar los realizados por integrantes de Bioingeniería.)' },
        { texto: '¿Cuántas versiones del programa de la trivia fueron realizadas?', respuesta: 'version',
          nota: 'Sale sola del número de versión de la app (se actualiza con cada versión nueva).' },
        { texto: '¿Cuántos MP se realizaron en el año 2026 según lo cargado en GLPI, contando todas las sedes?', respuesta: 462,
          nota: 'En 2025 fueron 196.' },
        { texto: '¿Cuál es el récord de más MP realizados en un mismo mes este año, contando todas las sedes?', respuesta: 43,
          nota: 'Fue en septiembre.' },
        { texto: '¿Cuántos equipos activos tenemos registrados en GLPI, contando todas las sedes?', respuesta: 1755,
          nota: 'En 2025 eran 1256: hoy son un 40% más.' },
        { texto: '¿Cuántas personas distintas hicieron un incidente a Bioingeniería en 2026?', respuesta: 310,
          nota: 'En 2025 fueron 287 personas. Seguimos llegando a más gente.' },
        { texto: '¿Cuántos equipos requieren mantenimiento preventivo según la planificación?', respuesta: 573,
          nota: 'De 1755 equipos activos, casi uno de cada tres.' },
        { texto: '¿Cuántos meses de experiencia en el hospital suma el equipo de Bioingeniería, contando los meses de PPS?', respuesta: 176,
          nota: 'Equivale a casi 15 años de experiencia.' },
        { texto: '¿Qué porcentaje del equipamiento que atendemos corresponde a la Red de Salud del Hospital?', respuesta: 28, unidad: '%' },
          // unidad: se agrega a la respuesta en la tele (28%).
      ],
    },

  ],

  /* ---------- Desempates (aproximación) ----------
     Hay desempate en CUALQUIER puesto empatado, porque el puesto define el orden para elegir premios.
     Las preguntas se usan en orden: la primera en el primer desempate que se juegue, la segunda en el segundo, etc.
     · Antes de anunciar al ganador: los empates que no tocan el 2° (del puesto más bajo al más alto) y, si hay, el del 1° (lo define).
     · Después de anunciar al ganador: los que tocan el 2° (ej.: 2°–3°, o dos que quedan empatados en el 2° tras el desempate del 1°).
     · Una sola pregunta ordena a todos los empatados (triple, cuádruple…) por cercanía. Si dos quedan exactamente igual de cerca,
       escriben otro número y se carga de nuevo en ese mismo desempate (no se gasta otra pregunta).
     Los que no hacen falta se saltean solos. */
  desempates: [
    { texto: '¿Cuántas marcas distintas de equipos tenemos activas?', respuesta: 302,
      nota: 'Más de 300 marcas para 1755 equipos.' },
    { texto: '¿Cuántos modelos distintos de equipos tenemos activos?', respuesta: 685,
      nota: '685 modelos distintos para 1755 equipos.' },
  ],
};
