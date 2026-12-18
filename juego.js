(() => {
  const D = window.DATOS;
  const $ = (s) => document.querySelector(s);
  const hayMapa = typeof L !== "undefined";
  const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  // ---------- utilidades (las fechas se cuentan en meses) ----------
  const aMes = (s) => { const [y, m] = s.split("-").map(Number); return y * 12 + (m - 1); };
  const mesActual = () => { const n = new Date(); return n.getFullYear() * 12 + n.getMonth(); };
  const fmt = (mes) => `${MESES[mes % 12]} de ${Math.floor(mes / 12)}`;
  const mezclar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const tieneCoords = (f) => hayMapa && typeof f.lat === "number" && typeof f.lng === "number";
  const km = (a, b) => {
    const R = 6371, r = Math.PI / 180;
    const dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  };
  const textoMeses = (n) => n === 0 ? "Clavaste el mes" : n === 1 ? "Le erraste por 1 mes" : `Le erraste por ${n} meses`;
  const textoKm = (k) => k < 0.2 ? "Ahí mismo" : k < 1 ? `A ${Math.round(k * 1000)} m` : `A ${k.toFixed(k < 10 ? 1 : 0)} km`;

  function placeholder(nombre) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f6e1df'/><stop offset='1' stop-color='#c97b84'/></linearGradient></defs><rect width='100%' height='100%' fill='url(#g)'/><text x='50%' y='46%' text-anchor='middle' font-family='Georgia' font-size='120' fill='#fff'>♥</text><text x='50%' y='62%' text-anchor='middle' font-family='Georgia' font-size='40' fill='#fff'>Acá va fotos/${nombre}</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function ponerFoto(img, f) {
    img.onerror = () => { img.onerror = null; img.src = placeholder(f.archivo); };
    img.src = "fotos/" + f.archivo;
  }
  function mostrar(id) {
    if (id !== "carta") {
      document.querySelectorAll(".reproductor").forEach((r) => (r.innerHTML = ""));
      document.querySelectorAll(".cancion").forEach((b) => b.classList.remove("sonando"));
    }
    document.querySelectorAll(".pantalla").forEach((p) => p.classList.toggle("activa", p.id === id));
    window.scrollTo(0, 0);
  }
  // ---------- sonidos (generados por el navegador, sin archivos) ----------
  let audio = null, mudo = false;
  try { mudo = localStorage.getItem("mudo") === "1"; } catch (e) {}
  function tono(frec, dur = 0.15, tipo = "sine", cuando = 0, vol = 0.14) {
    if (mudo) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const t = audio.currentTime + cuando, o = audio.createOscillator(), g = audio.createGain();
      o.type = tipo; o.frequency.setValueAtTime(frec, t);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur);
    } catch (e) {}
  }
  const notas = (lista, tipo = "triangle", paso = 0.1, dur = 0.25) => lista.forEach((f, i) => tono(f, dur, tipo, i * paso));
  const sonido = {
    click: () => tono(620, 0.07, "triangle", 0, 0.1),
    tick: () => tono(1400, 0.025, "square", 0, 0.025),
    pin: () => { tono(900, 0.08); tono(1350, 0.12, "sine", 0.06); },
    abrir: () => notas([392, 523, 659], "sine", 0.12, 0.4),
    bien: () => notas([523, 659, 784, 1047]),
    medio: () => notas([523, 659, 784], "triangle", 0.12),
    mal: () => notas([392, 311], "sine", 0.18, 0.35),
    final: () => notas([523, 659, 784, 1047, 784, 1047, 1319], "triangle", 0.13, 0.35)
  };

  // ---------- confeti ----------
  const COLORES = ["#e2412e", "#141414", "#ffffff", "#ffc83d"];
  function confeti(cant = 120, extra = {}) {
    if (typeof confetti !== "function") return;
    confetti({ particleCount: cant, spread: 80, origin: { y: 0.7 }, colors: COLORES, disableForReducedMotion: true, ...extra });
  }
  function fiesta() {
    const fin = Date.now() + 1800;
    (function cuadro() {
      confeti(6, { angle: 60, spread: 55, origin: { x: 0, y: 0.8 } });
      confeti(6, { angle: 120, spread: 55, origin: { x: 1, y: 0.8 } });
      if (Date.now() < fin) requestAnimationFrame(cuadro);
    })();
  }

  // ---------- sobre y carta ----------
  $("#nombreSobre").textContent = D.nombre;
  $("#saludo").textContent = D.carta.saludo;
  D.carta.parrafos.forEach((t) => {
    const p = document.createElement("p"); p.textContent = t; $("#parrafos").appendChild(p);
    if (/canci[oó]n/i.test(t) && D.canciones) $("#parrafos").appendChild(crearCanciones());
  });

  function crearCanciones() {
    const caja = document.createElement("div");
    caja.className = "canciones";
    const reproductor = document.createElement("div");
    reproductor.className = "reproductor";
    D.canciones.forEach((c) => {
      const b = document.createElement("button");
      b.className = "cancion";
      const t = document.createElement("b"); t.textContent = c.titulo;
      const a = document.createElement("span"); a.textContent = c.artista;
      b.append("▶", t, a);
      b.addEventListener("click", () => {
        caja.querySelectorAll(".cancion").forEach((x) => x.classList.toggle("sonando", x === b));
        reproductor.innerHTML = "";
        const f = document.createElement("iframe");
        f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(c.youtube) + "?autoplay=1";
        f.title = c.titulo + " – " + c.artista;
        f.allow = "autoplay; encrypted-media";
        f.allowFullscreen = true;
        reproductor.appendChild(f);
      });
      caja.appendChild(b);
    });
    caja.appendChild(reproductor);
    return caja;
  }
  $("#despedida").textContent = D.carta.despedida;
  $("#firma").textContent = D.carta.firma;
  document.querySelectorAll(".carta p").forEach((p) => { if (!p.textContent.trim()) p.remove(); });

  function leerCarta() { mostrar("carta"); }

  $("#btnSobre").addEventListener("click", () => {
    sonido.abrir();
    leerCarta();
  });
  $("#btnAlJuego").addEventListener("click", () => { sonido.click(); mostrar("intro"); });
  $("#btnReleer").addEventListener("click", leerCarta);

  // ---------- juego ----------
  const minDia = aMes(D.fechaInicio);
  const maxDia = D.fechaFin ? aMes(D.fechaFin) : mesActual();
  const slider = $("#slider");
  slider.min = 0; slider.max = maxDia - minDia;

  let partida = [], idx = 0, total = 0, resultados = [];
  let mapa = null, capaGuess = null, capaRes = null, guess = null, respondido = false;

  function vistaInicialMapa() {
    const pts = D.fotos.filter(tieneCoords).map((f) => [f.lat, f.lng]);
    if (pts.length > 1) mapa.fitBounds(pts, { padding: [30, 30] });
    else if (pts.length === 1) mapa.setView(pts[0], 6);
    else mapa.setView([-34.6, -58.4], 11);
  }

  function crearMapa() {
    if (mapa || !hayMapa) return;
    mapa = L.map("mapa", { attributionControl: true });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, attribution: "© OpenStreetMap"
    }).addTo(mapa);
    capaGuess = L.layerGroup().addTo(mapa);
    capaRes = L.layerGroup().addTo(mapa);
    mapa.on("click", (e) => {
      if (respondido) return;
      guess = e.latlng;
      capaGuess.clearLayers();
      L.circleMarker(guess, { radius: 9, color: "#1a1a1a", fillColor: "#e0483e", fillOpacity: 1, weight: 3 }).addTo(capaGuess);
      $("#notaMapa").textContent = "Podés moverlo tocando en otro lado";
      sonido.pin();
      actualizarBoton();
    });
  }

  const fotoActual = () => partida[idx];
  const diaElegido = () => minDia + Number(slider.value);
  function actualizarFecha() { $("#fechaElegida").textContent = fmt(diaElegido()); }
  function actualizarBoton() { $("#btnAdivinar").disabled = tieneCoords(fotoActual()) && !guess; }

  function empezar() {
    partida = mezclar(D.fotos).slice(0, Math.min(D.rondas || 5, D.fotos.length));
    idx = 0; total = 0; resultados = [];
    mostrar("ronda");
    crearMapa();
    cargarRonda();
  }

  function cargarRonda() {
    const f = fotoActual();
    respondido = false; guess = null;
    $("#numRonda").textContent = `Foto ${idx + 1} de ${partida.length}`;
    $("#totalPuntos").textContent = `${total} puntos`;
    ponerFoto($("#foto"), f);
    slider.value = Math.round((maxDia - minDia) / 2);
    slider.disabled = false;
    document.querySelectorAll(".ajustes button").forEach((b) => (b.disabled = false));
    actualizarFecha();
    $("#resultado").hidden = true;
    $("#btnAdivinar").hidden = false;

    const conMapa = tieneCoords(f);
    $("#bloqueMapa").hidden = !conMapa;
    if (conMapa) {
      capaGuess.clearLayers(); capaRes.clearLayers();
      $("#notaMapa").textContent = "Tocá el mapa para poner tu pin";
      vistaInicialMapa();
      setTimeout(() => { mapa.invalidateSize(); vistaInicialMapa(); }, 300);
    }
    actualizarBoton();
  }

  function adivinar() {
    const f = fotoActual();
    respondido = true;
    const conMapa = tieneCoords(f);
    const real = aMes(f.fecha);
    const diff = Math.abs(diaElegido() - real);
    const maxFecha = conMapa ? 500 : 1000;
    let pts = Math.round(maxFecha * Math.exp(-diff / (D.escalaMeses || 3)));

    $("#resFecha").textContent = `Fue en ${fmt(real)}. ${textoMeses(diff)}.`;
    $("#resLugar").textContent = "";

    if (conMapa) {
      const realLL = { lat: f.lat, lng: f.lng };
      const dist = km(guess, realLL);
      pts += Math.round(500 * Math.exp(-dist / (D.escalaKm || 25)));
      L.marker([f.lat, f.lng]).addTo(capaRes).bindTooltip((f.lugar || "Acá").split(",")[0], { permanent: true, direction: "top", offset: [-15, -12] });
      L.polyline([guess, realLL], { color: "#1a1a1a", dashArray: "6 6", weight: 2 }).addTo(capaRes);
      mapa.fitBounds(L.latLngBounds([guess, realLL]), { padding: [40, 40], maxZoom: 15 });
      $("#resLugar").textContent = `${f.lugar ? f.lugar + ". " : ""}${textoKm(dist)}.`;
    } else if (f.lugar) {
      $("#resLugar").textContent = f.lugar;
    }

    total += pts;
    resultados.push({ f, pts });
    $("#ptsRonda").textContent = pts;
    $("#totalPuntos").textContent = `${total} puntos`;
    $("#resRecuerdo").textContent = f.recuerdo || "";
    $("#btnSiguiente").textContent = idx + 1 < partida.length ? "siguiente" : "ver resultado";
    $("#btnAdivinar").hidden = true;
    $("#resultado").hidden = false;
    slider.disabled = true;
    document.querySelectorAll(".ajustes button").forEach((b) => (b.disabled = true));
    $("#resultado").scrollIntoView({ behavior: "smooth", block: "nearest" });
    if (pts >= 800) { sonido.bien(); confeti(160); }
    else if (pts >= 500) { sonido.medio(); confeti(50, { spread: 60 }); }
    else sonido.mal();
  }

  function siguiente() {
    idx++;
    if (idx < partida.length) cargarRonda();
    else terminar();
  }

  function terminar() {
    const max = partida.length * 1000;
    const pct = total / max;
    $("#finalTitulo").textContent =
      pct >= 0.85 ? "te acordás de todo" :
      pct >= 0.6 ? "muy bien, mi amor" :
      pct >= 0.35 ? "nada mal" : "vamos a tener que sacarnos más fotos";
    $("#finalPuntos").textContent = total;
    $("#finalMax").textContent = `/ ${max}`;
    const ul = $("#resumen"); ul.innerHTML = "";
    resultados.forEach(({ f, pts }) => {
      const li = document.createElement("li");
      const img = document.createElement("img"); ponerFoto(img, f);
      li.append(img, `${pts}`);
      ul.appendChild(li);
    });
    $("#mensajeFinal").textContent = D.mensajeFinal || "";
    mostrar("final");
    sonido.final();
    fiesta();
  }

  slider.addEventListener("input", () => { actualizarFecha(); sonido.tick(); });
  document.querySelectorAll(".ajustes button").forEach((b) =>
    b.addEventListener("click", () => {
      const v = Math.min(Number(slider.max), Math.max(0, Number(slider.value) + Number(b.dataset.d)));
      slider.value = v; actualizarFecha(); sonido.tick();
    })
  );
  $("#btnEmpezar").addEventListener("click", () => { sonido.click(); empezar(); });
  $("#btnOtra").addEventListener("click", () => sonido.click());
  $("#btnSiguiente").addEventListener("click", () => sonido.click());
  function pintarMudo() { $("#btnMudo").textContent = mudo ? "sonido: no" : "sonido: sí"; }
  $("#btnMudo").addEventListener("click", () => {
    mudo = !mudo; pintarMudo(); sonido.click();
    try { localStorage.setItem("mudo", mudo ? "1" : "0"); } catch (e) {}
  });
  pintarMudo();
  $("#btnAdivinar").addEventListener("click", adivinar);
  $("#btnSiguiente").addEventListener("click", siguiente);
  $("#btnOtra").addEventListener("click", empezar);
})();
