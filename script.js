const container = document.getElementById("container");
const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

// Ajustar tamaño del lienzo
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Dibujar corazón animado tipo neón
let t = 0;
function drawHeart() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);

  ctx.beginPath();
  ctx.shadowBlur = 30;
  ctx.shadowColor = "#ff66b2";
  ctx.strokeStyle = "#ff99cc";
  ctx.lineWidth = 4;

  // Dibujar forma paramétrica del corazón
  ctx.beginPath();
  for (let i = 0; i < Math.PI * 2; i += 0.02) {
    let x = 16 * Math.pow(Math.sin(i), 3);
    let y = 13 * Math.cos(i) - 5 * Math.cos(2 * i) - 2 * Math.cos(3 * i) - Math.cos(4 * i);
    x *= 15 + 2 * Math.sin(t / 10);
    y *= 15 + 2 * Math.sin(t / 10);
    ctx.lineTo(x, -y);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  t += 0.5;
  requestAnimationFrame(drawHeart);
}
drawHeart();

// Frases románticas 💕
const frases = [
  "Te amo 💖",
  "Eres mi amor 🎀",
  "Te quiero mucho 💞",
  "Mi bebé Jazmín 💕",
  "Hermosa mía 🌸",
  "Te extraño ✨",
  "Eres mi mujer 💋",
  "Jazmín, mi corazón 🌺",
  "Te pienso cada día 😊",
  "Mi amor hermoso 💐",
  "Mi mañosita 😍",
  "Primer mes 🥰",
  "Mi Jaz 🥺💖",
  "A tu lado siempre 🤭",
  "Te adoro 🤗",
  "21 de septiembre 🌻",
  "Mi princesa hermosa 😘",
  "Mi polola 🫶🏻",
  "Jazmin y Nacho 💝"
];

// Imágenes de símbolos (sin fondo)
const simbolos = [
  "https://em-content.zobj.net/source/apple/419/red-heart_2764-fe0f.png", // corazón
  "https://em-content.zobj.net/source/apple/419/two-hearts_1f495.png", // corazón rosa
  "https://em-content.zobj.net/source/apple/419/kiss-mark_1f48b.png", // beso
  "https://em-content.zobj.net/source/apple/419/sunflower_1f33b.png" // flor amarilla
];

// Imágenes grandes (fotos de pareja)
const fotos = [
  "IMG1.jpg", // fotos con mi Jaz 
  "IMG2.jpg",
  "IMG3.jpg",
  "IMG4.jpg",
  "IMG5.jpg",
  "IMG6.jpg",
  "IMG7.jpg"
];

// Crear palabra romántica
function crearPalabra() {
  const word = document.createElement("div");
  word.classList.add("word");
  word.innerText = frases[Math.floor(Math.random() * frases.length)];
  word.style.left = (30 + Math.random() * 40) + "vw";
  const dur = 8 + Math.random() * 8;
  word.style.animationDuration = dur + "s";
  container.appendChild(word);
  setTimeout(() => word.remove(), dur * 1000);
}

// Crear símbolo que cae
function crearSimbolo() {
  const img = document.createElement("img");
  img.src = simbolos[Math.floor(Math.random() * simbolos.length)];
  img.classList.add("symbol");
  img.style.left = Math.random() * 100 + "vw";
  const dur = 10 + Math.random() * 10;
  img.style.animationDuration = dur + "s";
  container.appendChild(img);
  setTimeout(() => img.remove(), dur * 1000);
}

// Crear foto que cae
function crearFoto() {
  const img = document.createElement("img");
  img.src = fotos[Math.floor(Math.random() * fotos.length)];
  img.classList.add("photo");
  img.style.left = (20 + Math.random() * 60) + "vw";
  const dur = 12 + Math.random() * 10;
  img.style.animationDuration = dur + "s";
  container.appendChild(img);
  setTimeout(() => img.remove(), dur * 1000);
}

// Intervalos de amor eterno 💗
setInterval(crearPalabra, 1500);
setInterval(crearSimbolo, 2000);
setInterval(crearFoto, 6000);
