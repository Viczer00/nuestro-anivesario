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
// 4. PANTALLA DE BLOQUEO CON CONTRASEÑA
// ==========================================
// Puedes poner varias claves válidas en minúsculas (ej. fecha, nombre de mascota, apodo)
const VALID_PASSWORDS = ["loba", "1606", "diciembre"];

function checkPassword() {
  const input = document.getElementById("lock-input").value.trim().toLowerCase();
  const errorEl = document.getElementById("lock-error");

  if (VALID_PASSWORDS.includes(input)) {
    document.getElementById("lock-screen").classList.add("unlocked");
    errorEl.innerText = "";
    // Arranca la música automáticamente al desbloquear
    if (!isPlaying) toggleMusic();
  } else {
    errorEl.innerText = "Clave incorrecta, inténtalo de nuevo ❤️";
  }
}

document.getElementById("lock-input").addEventListener("keypress", function(e) {
  if (e.key === "Enter") checkPassword();
});

// ==========================================
// 5. REPRODUCTOR VINILO (MÚSICA DE FONDO)
// ==========================================
const SONG_NAME = "Nerves"; // <-- Pon aquí el nombre real de la canción
document.getElementById("song-title").innerText = SONG_NAME;

const bgMusic = document.getElementById("bg-music");
const vinylPlayer = document.getElementById("vinyl-player");
const songStatus = document.getElementById("song-status");
const vinylControl = document.getElementById("vinyl-control");
let isPlaying = false;

bgMusic.volume = 0.45;

function toggleMusic() {
  if (isPlaying) {
    bgMusic.pause();
    vinylPlayer.classList.remove("playing");
    songStatus.innerText = "Pausada";
    vinylControl.innerText = "▶";
    isPlaying = false;
  } else {
    bgMusic.play().then(() => {
      vinylPlayer.classList.add("playing");
      songStatus.innerText = "Sonando ahora";
      vinylControl.innerText = "⏸";
      isPlaying = true;
    }).catch(() => {});
  }
}

// ==========================================
// 6. CARTA CON EFECTO MÁQUINA DE ESCRIBIR
// ==========================================
const LETTER_CONTENT = `Hoy cumplimos nuestro primer año juntos y todavía me sorprende lo rápido que pasa el tiempo cuando estoy contigo.

Gracias por cada risa, por acompañarme en mis días pesados, por entrenar juntos y por hacer que cada lugar que visitamos se vuelva un recuerdo inolvidable.

Este primer año es apenas el comienzo de todo lo que quiero construir a tu lado. Te amo muchísimo.`;

let letterOpened = false;

function openLetter() {
  if (letterOpened) return;
  letterOpened = true;

  document.getElementById("envelope-box").style.display = "none";
  const paper = document.getElementById("letter-paper");
  paper.classList.remove("hidden");

  const target = document.getElementById("typewriter-text");
  let index = 0;

  function typeChar() {
    if (index < LETTER_CONTENT.length) {
      target.textContent += LETTER_CONTENT.charAt(index);
      index++;
      setTimeout(typeChar, 28); // Velocidad de escritura (ms)
    }
  }
  typeChar();
}

// ==========================================
// 7. CUPONERA + MODAL + LLUVIA DE CORAZONES
// ==========================================
const couponsData = [
  { id: "c1", title: "Cena en tu lugar favorito", desc: "Tú eliges qué pedimos o a dónde vamos, yo invito." },
  { id: "c2", title: "Tarde de cine con gusgueras", desc: "Tú eliges la pelicula y yo pago el combo;)" },
  { id: "c3", title: "Vale por un cupón de Shein", desc: "Ideal para eso que llevas atorado en tu carrito hace meses. Tope $500:D" },
  { id: "c4", title: "Escapada de fin de semana", desc: "Válido para planear nuestro próximo viaje juntos." }
];

let pendingCouponId = null;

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
    div.onclick = () => openCouponModal(c, isRedeemed);
    container.appendChild(div);
  });
}

function openCouponModal(coupon, isRedeemed) {
  pendingCouponId = coupon.id;
  const modal = document.getElementById("coupon-modal");
  const titleEl = document.getElementById("cm-title");
  const descEl = document.getElementById("cm-desc");
  const confirmBtn = document.getElementById("cm-confirm-btn");

  if (!isRedeemed) {
    titleEl.innerText = `¿Canjear "${coupon.title}"?`;
    descEl.innerText = "Al confirmar quedará marcado como usado. ¡Tómale captura y mándamela!";
    confirmBtn.innerText = "¡Canjear ahora! ❤️";
    confirmBtn.onclick = () => {
      localStorage.setItem(pendingCouponId, "true");
      closeCouponModal();
      renderCoupons();
      launchHeartsConfetti();
    };
  } else {
    titleEl.innerText = `Restaurar "${coupon.title}"`;
    descEl.innerText = "Este cupón ya fue canjeado. ¿Quieres volver a dejarlo disponible?";
    confirmBtn.innerText = "Restaurar cupón";
    confirmBtn.onclick = () => {
      localStorage.removeItem(pendingCouponId);
      closeCouponModal();
      renderCoupons();
    };
  }

  modal.classList.remove("hidden");
}

function closeCouponModal() {
  document.getElementById("coupon-modal").classList.add("hidden");
}
{
function launchHeartsConfetti() {
  if (typeof confetti !== "function") return;

  const shapes = ["circle"];
  if (typeof confetti.shapeFromText === "function") {
    shapes.push(
      confetti.shapeFromText({ text: "❤️", scalar: 2 }),
      confetti.shapeFromText({ text: "🐾", scalar: 2 }),
      confetti.shapeFromText({ text: "🐺", scalar: 2 })
    );
  }

  confetti({
    particleCount: 55,
    spread: 80,
    origin: { y: 0.65 },
    colors: ["#e63946", "#ff758f", "#ffb3c1", "#ffffff"],
    shapes: shapes,
    scalar: 1.3
  });
}

}

renderCoupons();

// ==========================================
// 8. HUSKYS FLOTANTES DE FONDO
// ==========================================
function initFloatingHuskies() {
  const container = document.getElementById("husky-bg");
  if (!container) return;

  const icons = ["🐺", "🐾", "🐺", "🤍"];
  for (let i = 0; i < 14; i++) {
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
