// Compara tu gráfica con la que piden los creadores del juego.
//
// Cada gráfica lleva una nota de potencia: la GTX 1060 vale 100 y una que rinda el doble vale 200.
// Las notas son APROXIMADAS y están puestas a mano una sola vez: solo hay que tocarlas para añadir
// una gráfica nueva. No se enseñan en la web; sirven para saber cuál de dos gráficas es mejor.
const NVIDIA = {
  // Muy antiguas: solo hacen falta para entender requisitos de juegos veteranos
  6600: 1, 7600: 1, 7900: 1, 8600: 1, 8800: 3, 9600: 2, 9800: 3, 420: 3, 480: 32, "550 ti": 16, 555: 17, 560: 26, 645: 15, "650 ti": 30, 670: 48, 450: 14, 460: 22, 470: 28, 570: 32, 580: 36, "660 ti": 46, "780 ti": 95, 150: 20, 250: 10, 520: 4, 540: 6, 610: 4, 710: 5, 7800: 1, 6800: 1, 260: 12, 430: 5, 440: 7, 550: 14, 630: 8, 640: 12, 680: 56, 730: 10, 740: 14, 940: 14,
   "560 ti": 30, 600: 20, 650: 20, 660: 42,
  750: 30, "750 ti": 36, 760: 50, 770: 60, 780: 78, 900: 48, 950: 48, 960: 55, 970: 92, 980: 108, "980 ti": 135,
  // GTX 10 y 16
  1030: 20, 1050: 50, "1050 ti": 58, 1060: 100, 1070: 135, "1070 ti": 152, 1080: 165, "1080 ti": 205,
  1630: 40, 1650: 72, "1650 super": 100, 1660: 115, "1660 super": 130, "1660 ti": 132,
  // RTX 20 y 30
  2060: 152, "2060 super": 176, 2070: 182, "2070 super": 203, 2080: 212, "2080 super": 228, "2080 ti": 255,
  3050: 126, 3060: 172, "3060 ti": 230, 3070: 262, "3070 ti": 280, 3080: 345, "3080 ti": 385, 3090: 390,
  // RTX 40 y 50
  4060: 205, "4060 ti": 250, 4070: 335, "4070 super": 385, "4070 ti": 410, "4070 ti super": 440, 4080: 510, "4080 super": 515, 4090: 640,
  5050: 190, 5060: 250, "5060 ti": 285, 5070: 395, "5070 ti": 490, 5080: 565, 5090: 820,
  // De portátil: rinden menos que las de sobremesa con el mismo número. Cambia según el portátil: es un punto medio.
  "3050 portatil": 92, "3060 portatil": 150, "4050 portatil": 145, "4060 portatil": 185, "4070 portatil": 215,
  "5050 portatil": 165, "5060 portatil": 215, "5070 portatil": 245,
};
const AMD = {
  // Muy antiguas
  1600: 1, 1900: 1, 2600: 1, 3600: 1, 3870: 3, 3400: 1, 4850: 14, 4870: 18, 5670: 7, 5750: 11, 5770: 13, 6450: 2, 6570: 6, 6670: 8, 6950: 33, 7730: 11, 7770: 22, 3850: 3, 6750: 11, 6770: 13, 250: 12, "250x": 20, 260: 28, 265: 42, "560x": 42, 5450: 1, 5570: 6, 5850: 20, 5870: 24, 6870: 27, 6970: 38, 240: 7, 550: 25,
  "vega 6": 8, "vega 8": 10, "vega 11": 14, "390x": 108, 6850: 25, 7000: 18, 7750: 18, 7790: 32, 7850: 42, 7870: 50, 7950: 60, 7970: 75, 8800: 40,
  "260x": 32, 270: 45, "270x": 50, 280: 65, "280x": 72, 285: 65, 290: 95, "290x": 100, 360: 28, 370: 48, 380: 60, "380x": 68, 390: 102,
  // RX 400, 500 y Vega
  400: 38, 460: 38, 470: 85, 480: 96, 560: 42, 570: 88, 580: 98, 590: 108, "vega 56": 140, "vega 64": 155,
  // RX 5000 y 6000
  5500: 88, "5500 xt": 103, 5600: 6, "5600 xt": 150, 5700: 168, "5700 xt": 192, 6400: 52, "6500 xt": 78, 6600: 170, "6600 xt": 200,
  5300: 75, "6650 xt": 212, 6700: 215, "6700 xt": 248, "6750 xt": 258, "6950 xt": 385, 6800: 300, "6800 xt": 345, "6900 xt": 375,
  // RX 7000 y 9000
  7600: 215, "7600 xt": 228, "7700 xt": 300, "7800 xt": 360, "7900 xt": 455, "7900 xtx": 530,
  9060: 245, "9060 xt": 275, 9070: 440, "9070 xt": 495,
};
const TABLAS = { nvidia: NVIDIA, amd: AMD };

// Dos gráficas que se llevan menos de un 5 % se notan iguales: no decimos "no llega" por tan poco.
const MARGEN = 0.95;
// Si el juego solo publica un mínimo, con el doble de potencia consideramos que vas sobrado.
const HOLGURA = 2;
// Nota de una gráfica muy básica, para los juegos que se conforman con casi cualquier cosa.
const BASICA = 10;
// Gráficas de nuestra lista que no pueden calcular el trazado de rayos (luces y reflejos realistas).
const SIN_RAYOS = /^(1\d{3}|rx 5)/;

// Lee un texto de requisitos y devuelve la nota de la gráfica menos potente que nombra de cada marca.
// Si se piden varias alternativas, basta con tener la más modesta.
export function leerRequisito(texto) {
  const limpio = (texto ?? "").toLowerCase()
    .replace(/[™®©]/g, " ").replace(/[()]/g, " , ") // "2060 (Super)" no es lo mismo que "2060 Super"
    .replace(/rt x(?=\d)/g, "rtx ") // errata real: "RT X2060"
    .replace(/rx ?5600(?! ?xt)/g, "rx 5600 xt") // "RX 5600" a secas; la "HD 5600" es otra, mucho más antigua
    .replace(/(\d)(rtx|gtx|gt)\b/g, "$1 $2") // "2080RTX"
    .replace(/[-﻿\s]+/g, " ");
  const notas = {};
  let marca = null;
  // Recorremos el texto en orden. Al ver un nombre de marca, los números siguientes son suyos.
  const piezas = /(nvidia|geforce|gtx|rtx)|(intel|\barc\b|uhd|iris|adreno)|(vega \d\d?|(?<![ab\d])\d{3,4}(?: ?(?:ti super|ti|super|xtx|xt|x))?(?![a-z0-9]))|(amd|\bati\b|radeon|rx|hd|r[79]|vega)/g;
  for (const [, nvidia, intel, modelo, amd] of limpio.matchAll(piezas)) {
    if (nvidia) marca = "nvidia";
    else if (intel) marca = null; // las de Intel no están en nuestra lista
    else if (amd) marca = "amd";
    else if (marca) {
      // Escribimos igual todas las formas: "6800xt" y "6800 xt". Las antiguas van pegadas: "290x".
      const nombre = modelo.replace(/^(\d+) ?([a-z].*)$/, (_, n, letra) => (letra === "x" ? n + "x" : `${n} ${letra}`));
      const nota = TABLAS[marca][nombre];
      if (nota) notas[marca] = Math.min(notas[marca] ?? Infinity, nota);
    }
  }
  // Hay juegos ligeros que no nombran ninguna gráfica nuestra: piden una integrada (las que vienen dentro del
  // procesador), muy poca memoria, de 1 GB para abajo, o ser compatible con algo de hace muchos años
  // (DirectX 10, OpenGL 3 o Shader Model 4, que son funciones de dibujo). Cualquiera de la lista lo supera.
  if (!notas.nvidia && !notas.amd && /intel (?:u?hd|iris|gma)|integrated graphics|\b1 ?gb|\b(?:128|256|512|1024) ?mb|(?:directx|dx) ?(?:8|9|10)\b|open ?gl (?:es )?[1-3]\b|shader model [1-4]\b/.test(limpio)) notas.nvidia = notas.amd = BASICA;
  return notas;
}

// Nota de una gráfica de nuestra lista. Las de AMD empiezan por "rx" para no confundirlas.
const marcaDe = (modelo) => (modelo.startsWith("rx ") ? "amd" : "nvidia");
export function potencia(modelo) {
  const nota = TABLAS[marcaDe(modelo)][modelo.replace("rx ", "")];
  if (!nota) throw new Error(`Falta la potencia de ${modelo}`);
  return nota;
}

// Devuelve cómo queda tu gráfica frente a lo que pide el juego:
//   "recomendada" llega a lo recomendado       "minima" llega solo al mínimo
//   "holgada"     dobla el mínimo, y el juego no publica nada más
//   "por-debajo"  no llega al mínimo           "sin-rayos" le falta una función obligatoria
//   null          el juego no nombra ninguna gráfica
export function comparar(modelo, { minima, recomendada, rayos }) {
  if (rayos && SIN_RAYOS.test(modelo)) return "sin-rayos";
  const marca = marcaDe(modelo), nota = potencia(modelo);
  // Preferimos comparar con la gráfica que piden de tu marca; si no la nombran, con la otra.
  const pedida = (texto) => { const n = leerRequisito(texto); return n[marca] ?? n[marca === "amd" ? "nvidia" : "amd"] ?? null; };
  let min = pedida(minima), rec = pedida(recomendada);
  // Algunos juegos recomiendan, por error, una gráfica peor que la mínima: los tomamos como publicados al revés.
  if (rec !== null && min !== null && rec < min) [min, rec] = [rec, min];
  if (rec !== null && nota >= rec * MARGEN) return "recomendada";
  if (min === null) return null;
  if (nota < min * MARGEN) return "por-debajo";
  return rec === null && nota >= min * HOLGURA ? "holgada" : "minima";
}
