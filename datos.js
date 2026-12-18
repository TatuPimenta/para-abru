// =====================================================================
//  ESTE ES EL ÚNICO ARCHIVO QUE TENÉS QUE TOCAR
//  Cambiá los textos entre comillas y la lista de fotos.
// =====================================================================

window.DATOS = {
  // Cómo se llama ella (aparece en el sobre)
  nombre: "abru",

  // Primer mes que se puede elegir en el juego (año-mes)
  fechaInicio: "2023-10",

  // Último mes que se puede elegir. Dejalo vacío ("") para usar el mes actual.
  fechaFin: "2026-12",

  // ------------------------------------------------------------------
  //  LA CARTA
  //  Cada elemento de "parrafos" es un párrafo.
  // ------------------------------------------------------------------
  carta: {
    saludo: "",
    parrafos: [
      "Wow, ya un año desde que te hice esperar a que abrieras esa carta que tenías que leer en Córdoba. Increíble la situación que estabamos atravesando en ese momento y la que estamos ahora.",
      "Diria que te amo de la misma manera pero te estaría mintiendo. Me encanta verte crecer mi amor, no solo por el paso del tiempo sino por la madurez mental que me vas demostrando día a día y que cada vez tenés más claro la persona que sos. Quizás sigas siendo la misma chica indecisa y perfeccionista, pero ahora es con un objetivo claro y eso me fascina. Amo poder vivir tu crecimiento personal con vos. Sos mi chiquita que veo crecer. Aunque le de paja, aunque tenga que soportar mil cosas y a veces nadie te entienda y quieras hacerte bolita y llorar, mi osita sigue y sigue siendo cada vez mejor persona.",
      "No quiero que esta carta trate solo de amor, me gustaría más hacerte sonreir por todo lo que sos vos y no tanto por lo que somos ahora, aunque bueno obviamente yo escribiendo esto estoy super contento porque SOS MI NOVIA ABRIL. 2025 no fue un buen año, 2026 lo empezamos horrible pero menos mal que volviste y me llenaste de amor la vida.",
      "Amo que podamos hablar las cosas, amo que nos entendamos, que nuestras diferencias sean unicamente gustos musicales y que le ponés hielo al licuado de banana, después de eso no tengo ninguna queja jajaja. Sos la novia perfecta mi amor... me super amas, me das siempre el espacio para abrirme con vos, me impulsas un montonazo a ser creativo y literal mis dos proyectos actuales fueron pensados para vos.",
      "Te amo Abru, amo cada parte de tu cuerpito hermoso, de tu sonrisa que me vuelve loco y de tu peinado con los pelitos para adelante. Sos mi diseñadora favorita, sos mi persona favorita. Quizás 2026 no fue un año donde cumplí muchas metas, pero mierda a quién le importa eso, si cumplí mi sueño de estar con vos. No puedo creer que te digo te amo, que te puedo dar miles de besos y abrazos, de que puedo ser la persona más pelotuda con vos sin miedo a sentirme juzgado.",
      "Espero estar siendo ese novio que tanto soñaste, me esfuerzo todos los días para que nunca te vayas a dormir triste, enojada o ansiosa, aunque bueno con la tesis se me complicó un toque eso de no dormir ansiosa jajaja. Felicitaciones Abru, un 2026 donde supiste pensar, actuar y por sobre todo decidir.",
      "Te parece si vamos por un 2027 juntos? Lleno de alfajores y meriendas? Ah y la Nintendo switch obvio. No nos olvidemos de Cataratas... mejor me callo que son innumerables los planes que tenemos juntos. Eso es lo lindo de estar con vos.",
      "Te amo Abru, gracias por elegirme. Yo te eligiría en esta y mil vidas más, porque sos todo lo que me hace feliz (Si, estoy llorando). Pensar en vos es como completar un día a la perfección en mi agenda, es como esperar el 55 y querer que jamás venga para que no tenga que despegarme de vos, es como ver al rubius y cagarnos de risa, o incomodarnos viendo Modern Family. Es literalmente ponerme feliz por probar el trambus con vos jajajaja. Pensarte es mi fuente de dopamina.",
      "Como nuestro conflicto es musical... qué te parece si te dedico esta canción? Your Song - Elton John o Words - Bee Gees.",
      "Ah y como me haces sacar mi super lado creativo... te preparé un jueguito para refrescarte la memoria."
    ],
    despedida: "TE AMO ABRIL, felicitaciones mi diseñadora pero por sobre todas las cosas MI NOVIA.",
    firma: "Tatu."
  },

  // Canciones: aparecen debajo del párrafo que las menciona (el que dice "canción")
  canciones: [
    { titulo: "Your Song", artista: "Elton John", youtube: "FT3D1Cu6g10" },
    { titulo: "Words", artista: "Bee Gees", youtube: "UmoAMZg8MvI" }
  ],

  // ------------------------------------------------------------------
  //  LAS FOTOS DEL JUEGO  (el orden se mezcla en cada partida)
  //  - archivo:  nombre del archivo dentro de la carpeta "fotos"
  //  - fecha:    año-mes en que la sacaron
  //  - lat/lng:  dónde la sacaron. En Google Maps hacé clic derecho en el
  //              lugar y copiá los dos números que aparecen.
  //  - lugar:    nombre del lugar (se muestra al revelar la respuesta)
  //  - recuerdo: una frase sobre ese momento (opcional)
  // ------------------------------------------------------------------
  fotos: [
    { archivo: "foto1.webp",  fecha: "2026-11", lat: -34.60874, lng: -58.37378, lugar: "Cabildo, Plaza de Mayo", recuerdo: "" },
    { archivo: "foto2.webp",  fecha: "2026-08", lat: -34.57233, lng: -58.42061, lugar: "Bosques de Palermo, Libertador llegando a Godoy Cruz", recuerdo: "" },
    { archivo: "foto3.webp",  fecha: "2025-11", lat: -34.59064, lng: -58.43147, lugar: "Gurruchaga y José A. Cabrera", recuerdo: "" },
    { archivo: "foto4.webp",  fecha: "2026-07", lat: -34.58336, lng: -58.40442, lugar: "Las Heras y Billinghurst", recuerdo: "" },
    { archivo: "foto5.png",   fecha: "2024-11", lat: -34.60433, lng: -58.396, lugar: "Da Vinci, Av. Corrientes", recuerdo: "" },
    { archivo: "foto6.webp",  fecha: "2024-12", lat: -34.50723, lng: -58.55757, lugar: "Verduga 571, Boulogne", recuerdo: "" },
    { archivo: "foto7.webp",  fecha: "2025-09", lat: -34.62419, lng: -58.44358, lugar: "Emilio Mitre 201, Caballito", recuerdo: "" },
    { archivo: "foto8.webp",  fecha: "2025-10", lat: -34.63319, lng: -58.44306, lugar: "Parque Chacabuco", recuerdo: "" },
    { archivo: "foto9.webp",  fecha: "2026-07", lat: -34.60338, lng: -58.37887, lugar: "Teatro Gran Rex", recuerdo: "" },
    { archivo: "foto10.webp", fecha: "2026-09", lat: -34.58647, lng: -58.39169, lugar: "Centro Cultural Recoleta", recuerdo: "" }
  ],

  // Cuántas fotos se juegan por partida
  rondas: 10,

  // Mensaje que aparece al terminar el juego
  mensajeFinal: "No importa cuántos puntos sacaste: cada una de estas fotos es uno de mis recuerdos favoritos. Vamos por muchos más. Te amo, Abru.",

  // Dificultad (podés dejarlo así)
  escalaMeses: 5,  // cuanto más chico, más castiga errarle al mes
  escalaKm: 6      // cuanto más chico, más castiga errarle al lugar
};
