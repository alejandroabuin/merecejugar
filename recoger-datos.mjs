// Este programa pregunta a Steam qué opinan los jugadores de cada juego según su
// tarjeta gráfica y guarda solo los TOTALES en la carpeta web/datos (ningún nombre ni texto).
//
//   node graficas/recoger-datos.mjs            hace todo
//   node graficas/recoger-datos.mjs fichas     solo las fichas de los juegos (nombre, imagen, requisitos)
//   node graficas/recoger-datos.mjs opiniones  solo las opiniones, sin tocar la web
//   node graficas/recoger-datos.mjs probar     hace unas pocas preguntas para ver si Steam contesta bien, y no guarda nada
//   node graficas/recoger-datos.mjs montar     no pregunta nada: vuelve a montar web/datos con lo guardado
//
// Va guardando lo que consigue en la carpeta "guardado". Si se corta o Steam se cansa, al repetirlo
// sigue donde iba en vez de empezar de cero.
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { clasificar } from "./palabras.mjs";
import { comparar, potencia } from "./potencia.mjs";
import { GRAFICAS, JUEGOS } from "./listas.mjs";

const A_LA_VEZ = 8; // consultas simultáneas: pocas, para no molestar a Steam
const HORA = 3600 * 1000;
const DURA_FICHA = 30 * 24 * HORA; // los requisitos casi nunca cambian: valen un mes
const DURA_OPINION = 6 * 24 * HORA; // las opiniones cambian despacio: se renuevan una vez por semana
const que = process.argv[2] ?? "todo";
const pausa = (ms) => new Promise((sigue) => setTimeout(sigue, ms));
const fallos = [];

// Lo guardado de otras veces. Si aún no existe, empezamos con una lista vacía.
const carpeta = new URL("./guardado/", import.meta.url);
await mkdir(carpeta, { recursive: true });
const leer = async (nombre) => { try { return JSON.parse(await readFile(new URL(nombre, carpeta), "utf8")); } catch { return {}; } };
// Los guardados van en fila, uno detrás de otro: dos a la vez podrían estropear el archivo.
let fila = Promise.resolve();
const guardar = (nombre, datos) => (fila = fila.then(() => writeFile(new URL(nombre, carpeta), JSON.stringify(datos))));
const fichas = await leer("fichas.json");
const recogido = await leer("opiniones.json");
const caducado = (x, dura) => !x || Date.now() - x.cuando > dura;

// Pide una dirección. Si Steam falla, espera y lo intenta hasta 4 veces.
// Si contesta 429 ("demasiadas preguntas"), todos los trabajadores paran un rato. La tienda tarda unos
// 5 minutos en volver a contestar, así que en ese caso tenemos más paciencia: hasta 15 intentos.
let descanso = Promise.resolve();
async function pedir(url) {
  for (let intento = 1; ; intento++) {
    await descanso;
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (r.ok) return await r.json();
      if (r.status === 429) descanso = pausa(40000);
      throw new Error(`respuesta ${r.status}`);
    } catch (error) {
      if (intento >= (/429/.test(error.message) ? 15 : 4)) throw error;
      await pausa(1500 * intento);
    }
  }
}

// Valor central de una lista: la mitad queda por debajo y la mitad por encima.
function mediana(lista) {
  const orden = [...lista].sort((a, b) => a - b);
  return orden.length ? orden[Math.floor(orden.length / 2)] : 0;
}

// Resume un juego con una gráfica: cuántas opiniones leemos, cuántas se quejan del rendimiento
// y cuántas horas han jugado. Son las más recientes en español e inglés, hasta 100 por nombre.
async function resumir(juego, nombres) {
  const suma = { leidas: 0, quejas: 0 };
  const horas = [];
  for (const nombre of nombres) {
    const condiciones = {
      appid: juego,
      filter: 1, // las más recientes primero
      purchase_type: 1, // todas: compradas en Steam, con clave y juegos gratuitos
      hardware_gpu: nombre,
      languages: ["spanish", "latam", "english"],
      num_per_page: 100,
    };
    const url = "https://api.steampowered.com/IUserReviewsService/GetAppReviews/v1/?input_json=";
    const { response } = await pedir(url + encodeURIComponent(JSON.stringify(condiciones)));
    for (const o of response.reviews ?? []) {
      suma.leidas++;
      if (clasificar(o.review ?? "", o.voted_up) === "queja") suma.quejas++;
      horas.push((o.author?.playtime_forever ?? 0) / 60); // Steam lo da en minutos
    }
  }
  return { ...suma, horas: Math.round(mediana(horas)) };
}

// Saca de los requisitos oficiales solo la línea de la tarjeta gráfica. Cada juego la titula a su manera.
function graficaOficial(html) {
  const linea = /(?:Gr[áa]ficos|Graphics|Video(?: Card)?|Tarjeta (?:gr[áa]fica|de v[ií]deo)):\s*<\/strong>\s*([^<]+)/i.exec(html ?? "");
  return linea ? linea[1].replace(/&\w+;/g, " ").trim() : null;
}

// Ficha del juego: nombre, imagen y la gráfica que piden sus creadores.
async function ficha(juego) {
  const pedido = {
    ids: [{ appid: juego }],
    context: { language: "spanish", country_code: "ES" },
    data_request: { include_assets: true },
  };
  const [tienda, imagenes] = await Promise.all([
    pedir(`https://store.steampowered.com/api/appdetails?appids=${juego}&l=spanish&cc=es`),
    pedir("https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=" + encodeURIComponent(JSON.stringify(pedido))),
  ]);
  const d = tienda?.[juego]?.data;
  if (!d) throw new Error("Steam no da su ficha");
  const a = imagenes.response.store_items[0].assets ?? {};
  // Steam da la dirección con un hueco que hay que rellenar con cada archivo.
  const ruta = (f) => f && "https://shared.akamai.steamstatic.com/store_item_assets/" + a.asset_url_format.replace("${FILENAME}", f);
  return {
    id: juego,
    nombre: d.name.replace(/[™®©]/g, "").replace(/\s+/g, " ").trim(),
    fondo: ruta(a.library_hero_2x ?? a.library_hero) ?? d.header_image,
    cartel: d.header_image,
    minima: graficaOficial(d.pc_requirements?.minimum),
    recomendada: graficaOficial(d.pc_requirements?.recommended),
    // ¿OBLIGA a tener trazado de rayos? (luces y reflejos que solo calculan las gráficas modernas).
    // Muchos juegos lo nombran como un extra; solo cuentan estas frases, que dicen que es imprescindible.
    rayos: /ray.?tracing required|ray.?tracing.capable|RTX series required/i.test(d.pc_requirements?.minimum ?? ""),
  };
}

// Reparte las tareas entre unos pocos "trabajadores" que van cogiendo la siguiente.
async function repartir(tareas, cuantos) {
  let siguiente = 0;
  const trabajador = async () => {
    while (siguiente < tareas.length) {
      const { nombre, hacer } = tareas[siguiente++];
      try { await hacer(); } catch (error) { fallos.push(`${nombre}: ${error.message}`); }
    }
  };
  await Promise.all(Array.from({ length: cuantos }, trabajador));
}

// Prueba rápida: sirve para saber en un minuto si Steam contesta desde un ordenador nuevo (por ejemplo, GitHub).
if (que === "probar") {
  let conOpiniones = 0;
  // Los juegos más populares con una gráfica muy común: casi todos deben traer opiniones.
  const comun = GRAFICAS.find((g) => g.id === "rtx-3060");
  await repartir(JUEGOS.slice(0, 40).map((id) => ({ nombre: `opiniones ${id}`, hacer: async () => { if ((await resumir(id, comun.steam)).leidas) conOpiniones++; } })), A_LA_VEZ);
  let conFicha = 0;
  await repartir(JUEGOS.slice(0, 10).map((id) => ({ nombre: `ficha ${id}`, hacer: async () => { if ((await ficha(id)).nombre) conFicha++; } })), 3);
  const bien = conOpiniones >= 35 && conFicha === 10;
  console.log(`Juegos con opiniones: ${conOpiniones} de 40. Fichas: ${conFicha} de 10. ${bien ? "Steam contesta bien." : "Steam NO contesta bien."}`);
  fallos.slice(0, 10).forEach((x) => console.log(x));
  process.exit(bien ? 0 : 1);
}

console.time("Tiempo");
if (que === "todo" || que === "fichas") {
  const faltan = JUEGOS.filter((id) => caducado(fichas[id], DURA_FICHA));
  console.log(`Fichas por pedir: ${faltan.length}`);
  // Vamos guardando por si se corta a la mitad.
  const aviso = setInterval(() => {
    guardar("fichas.json", fichas);
    console.log(`Fichas: llevamos ${Object.keys(fichas).length}, fallos ${fallos.length}`);
  }, 30000);
  // La tienda admite menos preguntas seguidas que las opiniones: vamos de tres en tres.
  await repartir(faltan.map((id) => ({ nombre: `ficha ${id}`, hacer: async () => { fichas[id] = { ...(await ficha(id)), cuando: Date.now() }; } })), 3);
  clearInterval(aviso);
  await guardar("fichas.json", fichas);
}
if (que === "todo" || que === "opiniones") {
  const tareas = JUEGOS.flatMap((id) => GRAFICAS.map((g) => ({ clave: `${id}/${g.id}`, id, g })))
    .filter(({ clave }) => caducado(recogido[clave], DURA_OPINION))
    .map(({ clave, id, g }) => ({ nombre: clave, hacer: async () => { recogido[clave] = { ...(await resumir(id, g.steam)), cuando: Date.now() }; } }));
  console.log(`Combinaciones por pedir: ${tareas.length}`);
  // Cada 15 segundos guardamos lo que llevamos y lo contamos.
  const aviso = setInterval(() => {
    guardar("opiniones.json", recogido);
    console.log(`Llevamos ${Object.keys(recogido).length}, fallos ${fallos.length}`);
  }, 15000);
  await repartir(tareas, A_LA_VEZ);
  clearInterval(aviso);
  await guardar("opiniones.json", recogido);
}
console.timeEnd("Tiempo");

if (fallos.length) console.log(`Han fallado ${fallos.length} preguntas:\n` + fallos.slice(0, 15).join("\n"));
if (que === "fichas" || que === "opiniones") process.exit(fallos.length ? 1 : 0);

// ---------- Antes de tocar la web ----------
// Un fallo suelto (un juego que Steam retira, una respuesta que no llega) no debe bloquear a los otros 999.
// Donde falte algo usamos lo que la web ya tenía. Pero si falta mucho, o los datos nuevos parecen malos,
// nos paramos y la web se queda como estaba.
const parar = (motivo) => { console.error(`La web no se toca. ${motivo}`); process.exit(1); };
const MAXIMO_FALLOS = 0.02; // hasta un 2 % se puede tapar con lo anterior
const MINIMO_OPINIONES = 0.7; // si hay menos del 70 % de las opiniones de la última vez, algo va mal

const destino = new URL("./web/datos/", import.meta.url);
const deLaWeb = async (nombre) => { try { return JSON.parse(await readFile(new URL(nombre, destino), "utf8")); } catch { return null; } };
const indiceAnterior = await deLaWeb("indice.json");

// Un juego sin ficha no se puede enseñar: se queda fuera esta vez.
const lista = JUEGOS.filter((id) => fichas[id]);
if (lista.length < JUEGOS.length * (1 - MAXIMO_FALLOS)) parar(`Faltan las fichas de ${JUEGOS.length - lista.length} juegos.`);

let tapados = 0, vacios = 0;
for (const id of lista) {
  const faltan = GRAFICAS.filter((g) => !recogido[`${id}/${g.id}`]);
  if (!faltan.length) continue;
  const anterior = await deLaWeb(`juegos/${id}.json`);
  for (const g of faltan) {
    // Si tampoco había dato anterior, contamos cero opiniones: la web dirá "Faltan opiniones".
    const [leidas, quejas, horas] = anterior?.graficas[g.id] ?? [0, 0, 0];
    if (anterior?.graficas[g.id]) tapados++; else vacios++;
    recogido[`${id}/${g.id}`] = { leidas, quejas, horas };
  }
}
const huecos = tapados + vacios;
if (huecos > lista.length * GRAFICAS.length * MAXIMO_FALLOS) parar(`Faltan ${huecos} respuestas de Steam.`);
const total = lista.reduce((s, id) => s + GRAFICAS.reduce((n, g) => n + recogido[`${id}/${g.id}`].leidas, 0), 0);
// Comparamos la media por juego, para que añadir o quitar juegos de la lista no salte como un error.
if (indiceAnterior?.opiniones) {
  const ahora = total / lista.length, antes = indiceAnterior.opiniones / indiceAnterior.juegos.length;
  if (ahora < antes * MINIMO_OPINIONES) parar(`Hay muchas menos opiniones que la última vez: ${ahora.toFixed(0)} por juego en vez de ${antes.toFixed(0)}.`);
}
// Quita coletillas de edición que alargan el nombre sin ayudar a reconocer el juego:
// "Microsoft Flight Simulator (2020) 40th Anniversary Edition" pasa a "Microsoft Flight Simulator (2020)".
const nombreCorto = (n) => n.replace(/\s*[-–—:]?\s*(?:(?:40th Anniversary|GOTY|Complete|Reloaded|Steam|Emperor) Edition|The Complete Edition|Game of the Year(?: Edition)?|VERSIÓN DEL DIRECTOR|DIRECTOR'S CUT)$/i, "");

// Prepara los archivos que lee la web. Con 1.000 juegos, uno solo pesaría demasiado para un móvil, así que
// los partimos y la página pide únicamente lo que va a enseñar:
//   datos/indice.json          lista de gráficas y de juegos (nombre y cartel), para el buscador
//   datos/graficas/<id>.json   una gráfica con todos los juegos: "qué más puedes jugar"
//   datos/juegos/<id>.json     un juego con todas las gráficas, sus requisitos y la imagen de portada
// Los números van en listas cortas, [leídas, quejas, horas, requisito], y app.js les pone nombre.
const IMAGENES = "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/";
const corta = (url) => url.replace(IMAGENES, ""); // casi todas empiezan igual: no hace falta repetirlo mil veces
const celda = (id, g) => {
  const { leidas, quejas, horas } = recogido[`${id}/${g.id}`];
  return [leidas, quejas, horas, comparar(g.modelo, fichas[id])];
};
const escribir = (nombre, datos) => writeFile(new URL(nombre, destino), JSON.stringify(datos));
await mkdir(new URL("graficas/", destino), { recursive: true });
await mkdir(new URL("juegos/", destino), { recursive: true });
for (const g of GRAFICAS) await escribir(`graficas/${g.id}.json`, Object.fromEntries(lista.map((id) => [id, celda(id, g)])));
for (const id of lista) {
  const { minima, recomendada, fondo } = fichas[id];
  await escribir(`juegos/${id}.json`, { fondo: corta(fondo), minima, recomendada, graficas: Object.fromEntries(GRAFICAS.map((g) => [g.id, celda(id, g)])) });
}
// Los archivos de juegos que ya no están en la lista sobran.
for (const archivo of await readdir(new URL("juegos/", destino))) {
  if (!lista.includes(Number(archivo.replace(".json", "")))) await rm(new URL(`juegos/${archivo}`, destino));
}
// El índice se escribe al final: su fecha es la que avisa a la web de que hay datos nuevos.
await escribir("indice.json", {
  // La fecha del dato más antiguo de esta recogida (los tapados con lo anterior no llevan fecha).
  fecha: new Date(lista.reduce((min, id) => GRAFICAS.reduce((m, g) => Math.min(m, recogido[`${id}/${g.id}`].cuando ?? m), min), Date.now())).toISOString(),
  opiniones: total, // para comparar la próxima vez
  version: Date.now(),
  imagenes: IMAGENES,
  // La potencia solo sirve para ordenar el gráfico de menos a más potente; la web no la enseña.
  graficas: GRAFICAS.map(({ id, nombre, modelo }) => ({ id, nombre, potencia: potencia(modelo) })),
  juegos: lista.map((id) => ({ id, nombre: nombreCorto(fichas[id].nombre), cartel: corta(fichas[id].cartel) })),
});
console.log(`Guardados ${lista.length} juegos y ${GRAFICAS.length} gráficas, con ${total} opiniones. Tapados con lo anterior: ${tapados}. Vacíos: ${vacios}.`);