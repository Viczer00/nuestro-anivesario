// ==========================================
// 1. CONFIGURACIÓN DE FECHA DE ANIVERSARIO
// ==========================================
// Formato: "YYYY-MM-DDTHH:MM:SS" (Ajusta el día y hora exactos de octubre 2025)
const START_DATE = new Date("2025-12-05T00:00:00").getTime();

function updateCounter() {
  const now = new Date().getTime();
  const diff = now - START_DATE;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
}
setInterval(updateCounter, 1000);
updateCounter();

// ==========================================
// 2. MAPA INTERACTIVO Y RECUERDOS
// ==========================================
// Coordenadas iniciales centradas en Zamora, Mich.
const map = L.map('map').setView([19.9855, -102.2839], 6);

// Estilo de mapa oscuro (CartoDB Dark Matter - gratis y sin API Key)L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap',
  maxZoom: 19
}).addTo(map);

// Ícono personalizado de corazón
const heartIcon = L.divIcon({
  html: '<div style="font-size: 24px; filter: drop-shadow(0 0 6px rgba(230,57,70,0.8));">❤️</div>',
  className: 'custom-pin',
  iconSize: [30, 30],
  iconAnchor: [15, 15]
});

// LISTA DE RECUERDOS (Edita coordenadas, títulos, fechas, fotos y textos)
// Tip: Puedes sacar coordenadas exactas dando clic derecho en Google Maps
const memories = [
  {
    lat: 19.9920,
    lng: -102.3046,
    title: "Nuestra primera Navidad juntos",
    date: "Diciembre 2025 • Zamora",
    img: "img/juntos.jpg", // Cambia por "img/foto1.jpg"
    text: "Bien merricrismas con nuestros sueteres de la señorona y el año nuevo cuando te di el anillo con la promesa de siempre estar juntos..."
  },
  {
    lat: 21.8853,
    lng: -102.2916,
    title: "Nuestro viaje a Aguascalientes",
    date: "Mayo 2026 • Feria de San Marcos",
    img: "img/aguas.jpg", // Cambia por "img/ags.jpg"
    text: "Cuatro días increíbles juntos, caminando por la feria y cantando en el concierto de Empire of the Sun."
  },
  {
    lat: 19.9910,
    lng: -102.2750,
    title: "Nuestras tardes de Gym",
    date:" 2026 • Entrenando juntos",
    img: "img/gym.jpg", // Cambia por "img/gym.jpg"
    text: "Mi gymbro favorita (aunque tengamos muchos dìas trampra nyehehe)."
  },
  {
    lat: 20.0053,
    lng: -102.3118,
    title: "Donde empezó todo",
    date: "Diciembre 2025 • Zamora",
    img: "img/novia.jpg",
    text: "Aquí fue dónde Choso me tiro paro para pedirte que fueras mi jaina..."
  },
  {
    lat: 19.9855,
    lng: -102.2839,
    title: "Nuestra primera primerita salida",
    date: "Noviembre 2025 • Zamora",
    img: "img/primera.jpg",
    text: "Aquí va la historia de nuestra primera salida, yo muerto de amor por ti..."
  },
  {
    lat: 19.9032,
    lng: -102.2106,
    title: "Camecuaro juntos",
    date: "Marzo 2026 • Camecuaro",
    img: "img/camecuaro.jpg",
    text: "Cuando fuimos a Camecuarock y nos tomamos fotos juntitos (la de la mayonesa macorni es mi favorita)"
  },
  {
    lat: 19.9833,
    lng: -102.2811,
    title: "Graduación",
    date: "Agosto 2026 • Zamora",
    img: "img/graduacion.jpg",
    text: "Gracias por estar en uno de los momentos más importantes de mi vida y por ayudarme a no rendirme."
  },
  {
    lat: 21.1798,
    lng: -101.6873,
    title: "Viaje a León",
    date: "Diciembre 2025 • Zamora",
    img: "img/leon.jpg",
    text: "Cómo disfrute cumplir uno de mis sueños de adolescente contigo, que este sea el primero de muchos conciertos juntos..."
  },

];

// Agregar pines al mapa
memories.forEach(mem => {
  const marker = L.marker([mem.lat, mem.lng], { icon: heartIcon }).addTo(map);
  marker.on('click', () => openModal(mem));
});

function openModal(mem) {
  document.getElementById("modal-img").src = mem.img;
  document.getElementById("modal-date").innerText = mem.date;
  document.getElementById("modal-title").innerText = mem.title;
  document.getElementById("modal-text").innerText = mem.text;
  document.getElementById("memory-modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("memory-modal").classList.add("hidden");
}

// ==========================================
// 3. RAZONES ALEATORIAS
// ==========================================
const reasons = [
  "Porque haces que hasta el día más pesado en el trabajo valga la pena cuando te veo.",
  "Por cómo te ríes cuando estamos juntos y la paz que me das.",
  "Porque eres mi mejor equipo, tanto en el gym como en la vida.",
  "Por todos los viajes que nos faltan por hacer juntos.",
  "Porque contigo puedo ser 100% yo mismo sin filtros.",
  "Gracias por motivarme a no rendirme a pesar de que siempre me rindo muy rápido",
  "Te amo para toda la vida",
  "Siempre te extraño cuando voy a trabajar:(",
  "Gracias por estar junto a mí cuando nadie lo estuvo",
  "Que sean este año y muchisímos más",
  "Tu sonrisa me llena el alma y me hace menos pesada la vida",
  "Cocinas delicioso en serio",
  "Te amo mi kachita pornstar"

];

function newReason() {
  const randomIndex = Math.floor(Math.random() * reasons.length);
  document.getElementById("random-reason").innerText = `"${reasons[randomIndex]}"`;
}

// ==========================================
// 4. CUPONERA INTERACTIVA (Guarda estado en el cel)
// ==========================================
const couponsData = [
  { id: "c1", title: "Cena en tu lugar favorito", desc: "Tú eliges qué pedimos o a dónde vamos, yo invito." },
  { id: "c2", title: "Ida al cine con muchas gusgueras", desc: "Tú escoges la pelicula y el combo, yo pago;)." },
  { id: "c3", title: "Vale por un pedido de Shein", desc: "Ideal para eso que llevas atorado en tu carrito hace meses (Tope $500)." },
  { id: "c4", title: "Escapada de fin de semana", desc: "Válido para planear nuestro próximo viaje juntos." }
];

function renderCoupons() {
  const container = document.getElementById("coupons-container");
  container.innerHTML = "";

  couponsData.forEach(c => {
    const isRedeemed = localStorage.getItem(c.id) === "true";
    const div = document.createElement("div");
    div.className = `coupon ${isRedeemed ? "redeemed" : ""}`;
    div.innerHTML = `
      <div>
        <h4>${c.title}</h4>
        <p>${c.desc}</p>
      </div>
      <span class="coupon-status">${isRedeemed ? "Canjeado ✓" : "Canjear"}</span>
    `;
    div.onclick = () => toggleCoupon(c.id, c.title);
    container.appendChild(div);
  });
}

function toggleCoupon(id, title) {
  const isRedeemed = localStorage.getItem(id) === "true";
  if (!isRedeemed) {
    if (confirm(`¿Quieres canjear el cupón "${title}"? Tómale captura y mándamela ❤️`)) {
      localStorage.setItem(id, "true");
      renderCoupons();
    }
  }
}

renderCoupons();
// ==========================================
// 5. MÚSICA DE FONDO
// ==========================================
const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
const musicIcon = document.getElementById("music-icon");
let isPlaying = false;

bgMusic.volume = 0.4; // Volumen moderado (40%) para no asustar al abrir

function toggleMusic() {
  if (isPlaying) {
    bgMusic.pause();
    musicIcon.innerText = "🔇";
    musicBtn.classList.remove("playing");
    isPlaying = false;
  } else {
    bgMusic.play().then(() => {
      musicIcon.innerText = "🎵";
      musicBtn.classList.add("playing");
      isPlaying = true;
    }).catch(() => {});
  }
}

// Inicia la música automáticamente en el primer toque de pantalla
document.body.addEventListener("click", function initAudioOnFirstTap() {
  if (!isPlaying) {
    toggleMusic();
  }
  document.body.removeEventListener("click", initAudioOnFirstTap);
}, { once: true });
// ==========================================
// 6. HUSKYS FLOTANTES DE FONDO
// ==========================================
function initFloatingHuskies() {
  const container = document.getElementById("husky-bg");
  if (!container) return;

  const icons = ["🐺", "🐾", "🐺", "🤍"];
  const count = 14;

  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "husky-float";
    el.innerText = icons[i % icons.length];
    el.style.left = Math.random() * 95 + "vw";
    el.style.fontSize = (22 + Math.random() * 18) + "px";
    el.style.animationDuration = (14 + Math.random() * 14) + "s";
    el.style.animationDelay = (-Math.random() * 20) + "s";
    container.appendChild(el);
  }
}

initFloatingHuskies();
