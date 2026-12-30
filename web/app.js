// Lee los totales ya recogidos (carpeta "datos") y contesta: ¿me sirve esta gráfica para este juego?
const $ = (id) => document.getElementById(id);
let datos;

// Límites para decidir. Están aquí juntos para poder ajustarlos con facilidad.
const MINIMO = 10;        // con menos opiniones leídas no sacamos conclusiones
const FIABLE = 30;        // por debajo de esto avisamos de que es orientativo
const ALGUNAS = 0.1;      // 10 % de quejas: la respuesta lleva peros
const MUCHAS = 0.2;       // 20 % de quejas: es arriesgado

const SIMBOLO = { bien: "✓", regular: "!", mal: "✕", duda: "?" };

// Convierte textos de fuera en texto inofensivo antes de ponerlos en la página.
const limpio = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const porcentaje = (x) => Math.round((100 * x.quejas) / x.leidas);
// Escribe "1 opinión" o "5 opiniones"
const opiniones = (n) => `${n} ${n === 1 ? "opinión" : "opiniones"}`;

// PRIMERA SEÑAL: ¿llega tu gráfica a lo que piden los creadores del juego?
function senalGrafica(x) {
  if (x.requisito === "recomendada") return { tipo: "bien", titulo: "Tu gráfica cumple", texto: "Llega a lo recomendado." };
  // Hay juegos que solo publican un mínimo: si tu gráfica lo dobla, damos por hecho que cumple.
  if (x.requisito === "holgada") return { tipo: "bien", titulo: "Tu gráfica cumple", texto: "Supera de sobra el mínimo, que es lo único que publica el juego." };
  if (x.requisito === "sin-rayos") return { tipo: "mal", titulo: "Tu gráfica no es compatible", texto: "El juego exige trazado de rayos (luces y reflejos realistas) y esta gráfica no lo tiene." };
  if (x.requisito === "minima") return { tipo: "regular", titulo: "Tu gráfica va justa", texto: "Llega al mínimo, pero no a lo recomendado." };
  if (x.requisito === "por-debajo") return { tipo: "mal", titulo: "Tu gráfica no llega", texto: "Está por debajo del mínimo oficial." };
  return { tipo: "duda", titulo: "Requisitos poco claros", texto: "El juego no indica un modelo de gráfica." };
}

// ¿Está por debajo de lo que pide el juego, por potencia o porque le falta algo obligatorio?
const noLlega = (x) => x.requisito === "por-debajo" || x.requisito === "sin-rayos";

// SEGUNDA SEÑAL: ¿se quejan del rendimiento quienes lo juegan con esa gráfica?
function senalJuego(x) {
  if (x.leidas < MINIMO) return { tipo: "duda", titulo: "Faltan opiniones" };
  const quejas = x.quejas / x.leidas;
  if (quejas >= MUCHAS) return { tipo: "mal", titulo: "Muchas quejas de rendimiento" };
  if (quejas >= ALGUNAS) return { tipo: "regular", titulo: "Algunas quejas de rendimiento" };
  return { tipo: "bien", titulo: "Pocas quejas de rendimiento" };
}

// CONCLUSIÓN: qué significa cada combinación de las dos señales.
// Se lee así: CONCLUSION[señal de la gráfica][señal del juego] = [respuesta en grande, matiz]
const CONCLUSION = {
  bien: {
    bien: ["Te sirve", ""],
    regular: ["Te sirve", "Si notas tirones, probablemente sea cosa del juego."],
    mal: ["Tu gráfica no parece el problema", "El juego acumula quejas: cambiar de gráfica quizá no lo arregle."],
    duda: ["Debería servirte", "Cumple lo recomendado, pero faltan opiniones para confirmarlo."],
  },
  regular: {
    bien: ["Te sirve", "Tendrás que bajar la calidad."],
    regular: ["Te sirve, con peros", "Tendrás que bajar la calidad y puede que notes tirones."],
    mal: ["Arriesgado", "Vas justo y el juego da problemas."],
    duda: ["Debería funcionar", "Tendrás que bajar la calidad."],
  },
  mal: {
    bien: ["Vas muy justo", "Hay quien lo juega con ella, pero bajando mucho la calidad."],
    regular: ["Vas muy justo", "Hay quien lo juega con ella, pero espera problemas."],
    mal: ["Mejor no", "No llega al mínimo y hay muchas quejas."],
    duda: ["Mejor no", "No llega al mínimo oficial."],
  },
  duda: {
    bien: ["Te sirve", "Es lo que cuentan quienes la tienen."],
    regular: ["Te sirve", "Puede que notes tirones."],
    mal: ["Arriesgado", "Hay muchas quejas con esta gráfica."],
    duda: ["No lo sabemos", "Todavía no hay datos suficientes para responder."],
  },
};

// Junta las dos señales, la conclusión y el grupo en el que se coloca el juego más abajo.
function decidir(x) {
  const grafica = senalGrafica(x), juego = senalJuego(x);
  const conQuejas = juego.tipo === "regular" || juego.tipo === "mal";
  // Si le falta una función obligatoria, da igual lo que digan las opiniones.
  if (x.requisito === "sin-rayos") return { grafica, juego, conclusion: ["Mejor no", "El juego exige una función que esta gráfica no tiene."], grupo: "no" };
  let grupo = "sirve";
  if (grafica.tipo === "mal") grupo = juego.tipo === "bien" || juego.tipo === "regular" ? "justo" : "no";
  else if (grafica.tipo === "bien" && conQuejas) grupo = "juego";
  else if (grafica.tipo === "duda" && juego.tipo !== "bien") grupo = "justo";
  else if (grafica.tipo === "regular" && juego.tipo !== "bien") grupo = "justo";
  return { grafica, juego, conclusion: CONCLUSION[grafica.tipo][juego.tipo], grupo };
}

// Dibuja un círculo de color con su símbolo. El texto oculto lo leen los lectores de pantalla.
const circulo = (senal) => `<span class="circulo ${senal.tipo}"><span aria-hidden="true">${SIMBOLO[senal.tipo]}</span></span>`;

// La dirección guarda la elección (#/rtx-3060/1091500), así se puede compartir el enlace.
const enlace = (g, j) => `#/${g}/${j}`;
function elegido() {
  const [, g, j] = location.hash.split("/");
  return {
    g: datos.graficas.find((x) => x.id === g) ?? datos.graficas.find((x) => x.id === "gtx-1660-super"),
    j: datos.juegos.find((x) => String(x.id) === j) ?? datos.juegos[0],
  };
}

// ---------- Datos ----------
// Los datos van en trozos pequeños. Al empezar solo se carga la lista de nombres; después, lo de la gráfica
// y el juego elegidos. Lo que ya se ha cargado se guarda y no se vuelve a pedir.
async function traer(ruta) {
  const r = await fetch(ruta);
  if (!r.ok) throw new Error(r.status);
  return r.json();
}
// Los números llegan en listas cortas para que pesen poco: aquí les ponemos nombre.
const conNombre = ([leidas, quejas, horas, requisito]) => ({ leidas, quejas, horas, requisito });
const cadaUno = (lista) => Object.fromEntries(Object.entries(lista).map(([clave, x]) => [clave, conNombre(x)]));
const imagen = (ruta) => (ruta.startsWith("http") ? ruta : datos.imagenes + ruta);
// La versión al final de la dirección obliga al navegador a pedir los nuevos cuando se actualizan.
async function completar(g, j) {
  await Promise.all([
    g.juegos ?? traer(`datos/graficas/${g.id}.json?v=${datos.version}`).then((x) => { g.juegos = cadaUno(x); }),
    j.graficas ?? traer(`datos/juegos/${j.id}.json?v=${datos.version}`).then((x) => { Object.assign(j, x, { fondo: imagen(x.fondo), graficas: cadaUno(x.graficas) }); }),
  ]);
}

// Dibuja la conclusión y, debajo, las dos señales con el dato que las sostiene.
function pintarRespuesta(g, j) {
  const x = j.graficas[g.id];
  const r = decidir(x);
  // Steam deja a menudo los requisitos en inglés: cambiamos el "or" por "o".
  const oficial = (j.recomendada ?? j.minima)?.replace(/\bor\b/gi, "o").replace(/ better\b/i, " superior");
  const pocas = x.leidas < FIABLE ? " Son pocas: tómalo como orientación." : "";
  const detalle = x.leidas
    ? `${x.quejas} de ${opiniones(x.leidas)} con ${g.nombre} ${x.quejas === 1 ? "menciona" : "mencionan"} tirones, cierres o mala optimización.${pocas}`
    : "Nadie ha opinado todavía con esta gráfica.";
  $("respuesta").innerHTML = `
    <p class="conclusion">${r.conclusion[0]}</p>
    ${r.conclusion[1] ? `<p class="matiz">${r.conclusion[1]}</p>` : ""}
    <ul class="senales">
      <li>${circulo(r.grafica)}<div><h2>${r.grafica.titulo}</h2>
        <p>${r.grafica.texto}</p>
        ${oficial ? `<p class="pide">${j.recomendada ? "Recomendada" : "Requisito"}: ${limpio(oficial)}</p>` : ""}</div></li>
      <li>${circulo(r.juego)}<div><h2>${r.juego.titulo}</h2>
        <p>${detalle}</p>
        ${x.leidas >= MINIMO ? `<p class="pide">La mitad de quienes opinan pasa de ${x.horas} horas jugadas.</p>` : ""}</div></li>
    </ul>`;
}

// ---------- Comparación con otras gráficas ----------
// Una gráfica que no llega al mínimo no lleva barra: suele tener pocas quejas porque casi nadie
// compra el juego con ella, y una barra corta la haría parecer la mejor.
const conBarra = (x) => x.leidas >= MINIMO && !noLlega(x);
const porPotencia = () => [...datos.graficas].sort((a, b) => a.potencia - b.potencia);

// Dibuja las barras de una lista de gráficas. Lo usan la página y la ventana con todas.
function barras(lista, g, j) {
  // La barra más larga ocupa casi todo el ancho; nunca usamos menos de un 20 % de tope,
  // para que un 2 % no parezca enorme.
  const tope = Math.max(20, ...lista.map((o) => j.graficas[o.id]).filter(conBarra).map(porcentaje));
  return `<ul class="barras">${lista.map((o, fila) => {
    const x = j.graficas[o.id];
    const barra = conBarra(x)
      ? `<span class="barra" style="width:${(porcentaje(x) / tope) * 82}%"></span><span class="valor">${porcentaje(x)} %</span>`
      : `<span class="nota">${x.requisito === "sin-rayos" ? "No es compatible" : noLlega(x) ? "No llega al mínimo" : "Pocas opiniones"}</span>`;
    return `<li style="--fila:${fila}"><a href="${enlace(o.id, j.id)}" ${o.id === g.id ? 'aria-current="true"' : ""}>
      <span>${o.nombre}</span><span class="pista">${barra}</span>
      <span class="nota detalle">${x.quejas} de ${opiniones(x.leidas)}</span></a></li>`;
  }).join("")}</ul>`;
}

// En la página salen solo la tuya y las más parecidas. Las demás se ven en una ventana aparte.
const CERCANAS = 12;
function pintarComparacion(g, j) {
  const orden = porPotencia();
  const enSteam = `<p class="bajada"><a class="fuera" href="https://store.steampowered.com/app/${j.id}/?l=spanish#app_reviews_hash">Leer las opiniones en Steam</a></p>`;
  // En algunos juegos casi nadie indica su gráfica al opinar. Un gráfico casi vacío no ayuda: lo decimos y ya está.
  if (orden.filter((o) => conBarra(j.graficas[o.id])).length < 3) {
    $("comparar").innerHTML = `
      <h2>${limpio(j.nombre)} con otras gráficas</h2>
      <p class="bajada">Muy pocos jugadores han indicado su gráfica al opinar sobre este juego, así que todavía no podemos compararlas.</p>
      ${enSteam}`;
    return;
  }
  // Las más parecidas en potencia que tengan datos. La elegida sale siempre, aunque no los tenga.
  const lejos = (o) => Math.abs(Math.log(o.potencia / g.potencia));
  const cerca = new Set([g, ...orden.filter((o) => o !== g && conBarra(j.graficas[o.id])).sort((a, b) => lejos(a) - lejos(b)).slice(0, CERCANAS - 1)]);
  $("comparar").innerHTML = `
    <h2>${limpio(j.nombre)} con otras gráficas</h2>
    <p class="bajada">Porcentaje de opiniones que mencionan problemas de rendimiento: cuanto menos, mejor. Salen la tuya y las más parecidas, de menos a más potente.</p>
    ${barras(orden.filter((o) => cerca.has(o)), g, j)}
    <button type="button" class="mas" id="ver-todas" aria-haspopup="dialog">Ver las ${orden.length} gráficas</button>
    ${enSteam}`;
}

// Ventana con todas las gráficas: la página no se alarga y al cerrarla se sigue donde se estaba.
// Primero van las que tienen porcentaje. Las otras no llevan barra, así que se juntan al final ocupando poco.
function abrirTodas() {
  const { g, j } = elegido();
  const orden = porPotencia();
  const sueltas = (titulo, lista, nota) => (lista.length ? `<h3>${titulo}</h3><ul class="sueltas">${lista.map((o) => `
    <li><a href="${enlace(o.id, j.id)}" ${o === g ? 'aria-current="true"' : ""}>${o.nombre} <span class="nota">${nota(j.graficas[o.id])}</span></a></li>`).join("")}</ul>` : "");
  $("todas-titulo").textContent = `${j.nombre} con cada gráfica`;
  $("todas-lista").innerHTML = `
    ${barras(orden.filter((o) => conBarra(j.graficas[o.id])), g, j)}
    ${sueltas("Faltan opiniones para dar un porcentaje", orden.filter((o) => !conBarra(j.graficas[o.id]) && !noLlega(j.graficas[o.id])), (x) => opiniones(x.leidas))}
    ${sueltas("No llegan a lo que pide el juego", orden.filter((o) => noLlega(j.graficas[o.id])), (x) => (x.requisito === "sin-rayos" ? "no es compatible" : "bajo el mínimo"))}`;
  $("todas").showModal();
  // Se abre con tu gráfica a la vista; si no tiene barra, desde el principio.
  const actual = document.querySelector("#todas-lista .barras [aria-current]");
  $("todas-lista").scrollTop = actual ? actual.offsetTop - $("todas-lista").clientHeight / 2 : 0;
}
// Frases que salen al dejar el ratón sobre los círculos de un juego concreto.
function explicar(x, r, g) {
  return {
    grafica: `${r.grafica.titulo}. ${r.grafica.texto}`,
    juego: x.leidas
      ? `${r.juego.titulo}: ${x.quejas} de ${opiniones(x.leidas)} con ${g.nombre}${x.leidas >= MINIMO ? ` (${porcentaje(x)} %)` : ""}.`
      : "Nadie ha opinado todavía con esta gráfica.",
  };
}

// Un círculo con su etiqueta visible y su explicación, que aparece al pasar el ratón.
const senalConAyuda = (etiqueta, senal, ayuda) =>
  `<span class="senal">${circulo(senal)}${etiqueta}<span class="ayuda">${ayuda}</span></span>`;

// Leyenda: qué significa cada símbolo. Los porcentajes salen de los mismos límites que usa la web,
// así que si algún día los cambiamos, la leyenda se actualiza sola.
function leyenda() {
  const a = ALGUNAS * 100, m = MUCHAS * 100;
  const filas = [
    ["Gráfica", "¿llega a lo que pide el juego?", [["bien", "Llega a lo recomendado"], ["regular", "Solo llega al mínimo"], ["mal", "No llega al mínimo"], ["duda", "Requisitos poco claros"]]],
    ["Rendimiento", "¿se quejan de cómo va el juego?", [["bien", `Menos del ${a} % se queja`], ["regular", `Entre el ${a} y el ${m} %`], ["mal", `${m} % o más`], ["duda", "Faltan opiniones"]]],
  ];
  return `<dl class="leyenda">${filas.map(([nombre, pregunta, estados]) => `
    <div><dt><b>${nombre}</b> ${pregunta}</dt>
      <dd>${estados.map(([tipo, texto]) => `<span>${circulo({ tipo })}${texto}</span>`).join("")}</dd></div>`).join("")}</dl>`;
}

// Grupos de juegos que ha desplegado el usuario.
// Se recuerdan al cambiar de juego y también en el historial, para que Atrás deje todo igual.
let abiertos = new Set();
const PRIMEROS = 12; // juegos que se ven de cada grupo antes de pulsar "Ver todos"

// Todos los juegos repartidos según la respuesta para la gráfica elegida.
function pintarMisJuegos(g, actual) {
  const lista = datos.juegos.map((j) => ({ j, r: decidir(g.juegos[j.id]) }));
  // En "Te sirve" también hay juegos en los que la gráfica solo llega al mínimo: si los hay, lo avisamos.
  const bajando = lista.some((x) => x.r.grupo === "sirve" && x.r.grafica.tipo === "regular");
  // Cada grupo: su nombre interno (que decide el color del fondo), su título, un nombre corto
  // para el botón que lleva a él y una frase que lo explica.
  const grupos = [
    ["sirve", "Te sirve", "Te sirve", `Para estos juegos no hace falta cambiar de gráfica.${bajando ? " En algunos tendrás que bajar la calidad." : ""}`],
    ["juego", "Tu gráfica cumple, pero el juego da problemas", "El juego da problemas", "Hay quejas de rendimiento. Cambiar de gráfica quizá no lo arregle."],
    ["justo", "Vas justo o hay dudas", "Vas justo o hay dudas", "Puede funcionar bajando la calidad, pero no es seguro."],
    ["no", "Mejor no", "Mejor no", "Tu gráfica está por debajo del mínimo oficial."],
  ];
  const cuantos = (grupo) => lista.filter((x) => x.r.grupo === grupo).length;
  $("misjuegos").innerHTML = `
    <div class="entrada">
    <h2>Qué más puedes jugar con tu ${g.nombre}</h2>
    <p class="bajada">Así se reparten los ${lista.length} juegos que tenemos. Pulsa un grupo para ir a él.</p>
    <div class="saltos">${grupos.filter(([grupo]) => cuantos(grupo)).map(([grupo, , corto]) =>
      `<a class="grupo-${grupo}" href="#grupo-${grupo}" data-ir="grupo-${grupo}">${corto} <b>${cuantos(grupo)}</b></a>`).join("")}</div>
    <p class="bajada truco">Pasa el ratón por los círculos para ver qué significan.</p>
    ${leyenda()}
    </div>
    ${grupos.map(([grupo, titulo, , frase]) => {
      const suyos = lista.filter((x) => x.r.grupo === grupo);
      if (!suyos.length) return ""; // un grupo vacío no se dibuja
      // Si solo sobran uno o dos, no merece la pena esconderlos.
      const plegado = !abiertos.has(grupo) && suyos.length > PRIMEROS + 2;
      const aLaVista = plegado ? suyos.slice(0, PRIMEROS) : suyos;
      return `<section class="grupo grupo-${grupo}" id="grupo-${grupo}">
        <h3>${titulo} <span class="cuantos">${suyos.length} ${suyos.length === 1 ? "juego" : "juegos"}</span></h3>
        <p class="frase">${frase}</p>
        <div class="fichas">${aLaVista.map(({ j, r }) => {
          const ayuda = explicar(g.juegos[j.id], r, g);
          return `
          <a href="${enlace(g.id, j.id)}" ${j === actual ? 'aria-current="true"' : ""}>
            <span class="marco"><img src="${limpio(j.cartel)}" alt="" loading="lazy"></span>
            <span class="pareja" role="img" aria-label="${ayuda.grafica} ${ayuda.juego}">${senalConAyuda("Gráfica", r.grafica, ayuda.grafica)}${senalConAyuda("Rendimiento", r.juego, ayuda.juego)}</span>
            <b>${limpio(j.nombre)}</b></a>`;
        }).join("")}</div>
        ${suyos.length > PRIMEROS + 2 ? `<button type="button" class="mas" data-abrir="${grupo}" aria-expanded="${!plegado}">${plegado ? `Ver los ${suyos.length} juegos` : "Ver menos"}</button>` : ""}</section>`;
    }).join("")}`;
  return cuantos("sirve"); // la portada lo usa en su enlace a la lista
}

// Hace que el nombre elegido quepa en una línea: primero estrecha la letra y luego la encoge.
// Lo medimos con un texto invisible para no mover la página mientras probamos.
function ajustar(boton) {
  const titulo = $("pregunta");
  const prueba = document.createElement("span");
  prueba.textContent = boton.textContent;
  prueba.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap";
  titulo.append(prueba);
  const letra = parseFloat(getComputedStyle(titulo).fontSize);
  // Dejamos sitio para la flechita y el signo de interrogación.
  const hueco = Math.min(titulo.parentElement.clientWidth * 0.9, titulo.clientWidth) - letra * 1.6;
  for (const [ancho, escala] of [[125, 1], [100, 1], [75, 1], [75, 0.85], [75, 0.7], [75, 0.55]]) {
    for (const x of [prueba, boton]) { x.style.fontStretch = ancho + "%"; x.style.fontSize = escala + "em"; }
    if (prueba.offsetWidth <= hueco) break;
  }
  // Si ni así cabe (nombres larguísimos en el móvil), lo partimos en dos líneas en vez de cortarlo.
  const partir = prueba.offsetWidth > hueco;
  boton.style.whiteSpace = partir ? "normal" : "";
  boton.style.maxWidth = partir ? `${hueco + letra * 0.6}px` : "";
  if (partir) boton.style.fontSize = "0.7em";
  prueba.remove();
}
const ajustarTodo = () => { ajustar($("grafica")); ajustar($("juego")); };

// ---------- Movimiento ----------
// Hay personas que se marean con las animaciones y las desactivan en su equipo: lo respetamos.
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)");

let cascadaVista = false; // pasa a true cuando ya se ha visto la cascada de tarjetas

// Vigila qué partes entran en pantalla. Al entrar, les quita "espera" y empieza su animación.
const vigia = new IntersectionObserver((vistas) => {
  vistas.filter((v) => v.isIntersecting).forEach((v, i) => {
    v.target.style.setProperty("--turno", i); // las que entran a la vez salen una detrás de otra
    v.target.classList.replace("espera", "entra");
    vigia.unobserve(v.target); // solo se anima una vez
    if (v.target.matches(".fichas a")) cascadaVista = true;
  });
}, { threshold: 0.12 });

// Prepara las barras y las tarjetas recién dibujadas para que se animen al llegar a ellas.
function prepararMovimiento() {
  vigia.disconnect(); // olvida las de la elección anterior, que ya no existen
  if (sinMovimiento.matches) return;
  // Las barras se animan siempre, porque cambian con cada juego. Las tarjetas, solo en la primera consulta.
  document.querySelectorAll(cascadaVista ? "#comparar .barras" : "#comparar .barras, .fichas a").forEach((x) => {
    x.classList.add("espera");
    vigia.observe(x);
  });
}

// Cambia la imagen de la portada fundiendo la anterior con la nueva.
// La grande pesa bastante y a veces tarda o no llega. Por eso la cargamos aparte y, si en 3 segundos no está
// o falla, ponemos el cartel pequeño del juego: así nunca se queda a la vista el fondo de otro juego.
let fondoPedido; // el último que se ha pedido: si se elige otro juego mientras carga, el viejo ya no se pone
function cambiarFondo(grande, pequeno) {
  if (fondoPedido === grande) return; // si solo cambia la gráfica, la imagen no se mueve
  fondoPedido = grande;
  const img = $("fondo");
  const portada = img.parentElement;
  let puesta = false; // true cuando ya está puesta la grande
  const poner = (url) => {
    const anterior = img.getAttribute("src");
    portada.style.backgroundImage = anterior ? `url(${JSON.stringify(anterior)})` : ""; // la anterior queda detrás
    img.src = url;
    img.hidden = false;
    img.classList.remove("aparece");
    void img.offsetWidth; // obliga al navegador a empezar la animación desde cero
    img.classList.add("aparece");
  };
  // Carga una imagen sin enseñarla y avisa de si ha llegado bien
  const cargar = (url, bien, mal) => {
    const prueba = new Image();
    prueba.onload = () => { if (fondoPedido === grande) bien(); };
    prueba.onerror = () => { if (fondoPedido === grande) mal(); };
    prueba.src = url;
  };
  const ponerPequeno = () => {
    if (puesta || fondoPedido !== grande) return;
    cargar(pequeno, () => { if (!puesta) poner(pequeno); }, () => {
      if (puesta) return;
      // Tampoco llega el cartel: dejamos el color oscuro de la portada, sin imagen rota
      img.hidden = true;
      img.removeAttribute("src");
      portada.style.backgroundImage = "";
    });
  };
  const espera = setTimeout(ponerPequeno, 3000);
  cargar(grande, () => { puesta = true; clearTimeout(espera); poner(grande); }, () => { clearTimeout(espera); ponerPequeno(); });
}
// ---------- Moverse por la página ----------
// Las direcciones con # ya se usan para guardar la gráfica y el juego. Por eso los accesos directos
// no cambian la dirección: llevan "data-ir" con el nombre de la sección y bajamos nosotros.
// "deGolpe" salta sin deslizarse: se usa al plegar una lista, porque la página acaba de encoger.
function irA(id, deGolpe = false) {
  const destino = $(id);
  if (!destino) return;
  destino.scrollIntoView({ behavior: deGolpe || sinMovimiento.matches ? "auto" : "smooth" });
  destino.tabIndex = -1; // permite que el teclado y los lectores de pantalla sigan desde ahí
  destino.focus({ preventScroll: true });
}

// Apunta en el historial del navegador a qué altura estamos, para volver ahí con el botón Atrás.
let espera;
function guardarSitio() {
  clearTimeout(espera);
  history.replaceState({ y: scrollY, abiertos: [...abiertos] }, "");
}

// Despliega o pliega un grupo de juegos y vuelve a dibujar solo esa sección.
function desplegar(parte) {
  const { g, j } = elegido();
  const cerrar = abiertos.has(parte);
  if (cerrar) abiertos.delete(parte); else abiertos.add(parte);
  const antes = scrollY;
  pintarMisJuegos(g, j);
  scrollTo(0, antes); // al desplegar, lo que se estaba mirando no se mueve
  if (cerrar) irA(`grupo-${parte}`, true); // al plegar, subimos al principio
  else document.querySelector(`[data-abrir="${parte}"]`)?.focus({ preventScroll: true });
}

// ---------- Modo claro u oscuro ----------
const LUNA = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>`;
const SOL = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>`;
// Los botones dicen a qué modo se cambia, no en cuál se está.
function pintarTema() {
  const otro = document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro";
  document.querySelectorAll(".tema").forEach((b) => {
    const texto = `Modo ${otro}`;
    b.innerHTML = (otro === "oscuro" ? LUNA : SOL) + (b.matches(".con-texto") ? texto : "");
    b.setAttribute("aria-label", texto);
    if (!b.matches(".con-texto")) b.title = texto; // el de la barra es solo un dibujo: el nombre sale al pasar el ratón
  });
}
function cambiarTema() {
  const tema = document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro";
  document.documentElement.dataset.tema = tema;
  try { localStorage.setItem("tema", tema); } catch { /* no se puede guardar: valdrá hasta que se cierre la página */ }
  pintarTema();
}
function prepararTema() {
  pintarTema();
  document.querySelectorAll(".tema").forEach((b) => b.addEventListener("click", cambiarTema));
  // Si el equipo pasa a oscuro al anochecer, la web también, salvo que la persona ya haya elegido.
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    try { if (localStorage.getItem("tema")) return; } catch { /* sin nada guardado, seguimos al equipo */ }
    document.documentElement.dataset.tema = e.matches ? "oscuro" : "claro";
    pintarTema();
  });
}

// ---------- Ventanas ----------
const cerrarVentanas = () => document.querySelectorAll(".ventana[open]").forEach((v) => v.close());

// ---------- Buscador ----------
// Deja un texto listo para comparar: sin tildes, sin mayúsculas y sin espacios ni signos.
const llano = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const NUMEROS = { ii: "2", iii: "3", iv: "4", v: "5", vi: "6", vii: "7", viii: "8", ix: "9", six: "6" };

// ¿Coincide un nombre con lo que se ha escrito? Se compara desde el principio de cada palabra, y las
// siglas se sacan solas: "Grand Theft Auto V" sale con "gta 5" o "gta v", y "Red Dead Redemption 2", con "rdr2".
function coincide(nombre, texto) {
  const escritas = texto.split(/\s+/).map(llano).filter(Boolean), junto = escritas.join("");
  const palabras = nombre.replace(/['’]/g, "").split(/[^\p{L}\p{N}]+/u).map(llano).filter(Boolean);
  const conCifras = palabras.map((p) => NUMEROS[p] ?? p); // "V" también es "5"
  return [palabras, conCifras].some((lista) => {
    // El nombre leído desde cada una de sus palabras: "eldenring", "ring"
    const desde = lista.map((_, i) => lista.slice(i).join(""));
    const siglas = lista.map((p) => (/^\d+$/.test(p) ? p : p === "microsoft" ? "ms" : p[0])).join("").replace(/^t(?=.)/, (t) => (lista[0] === "the" ? "" : t));
    return desde.some((n) => n.startsWith(junto))
      || escritas.every((e) => desde.some((n) => n.startsWith(e)))
      || (junto.length > 1 && siglas.startsWith(junto))
      || (/^[a-z]+\d$/.test(junto) && siglas.includes(junto)) // "r6": Tom Clancy's Rainbow Six
      || (lista[0] === "the" && ("t" + siglas).startsWith(junto) && junto.length > 1);
  });
}
// A las gráficas les añadimos la marca y "laptop", que es como llaman muchas webs a las de portátil.
const nombreLargo = (o) => (!o.potencia ? o.nombre : `${o.nombre.startsWith("RX") ? "AMD Radeon" : "NVIDIA GeForce"} ${o.nombre}${o.nombre.endsWith("portátil") ? " laptop" : ""}`);
let buscando = "juego"; // qué se está eligiendo: "grafica" o "juego"
function pintarResultados() {
  const { g, j } = elegido();
  const texto = $("busqueda").value.trim();
  let grupos;
  if (buscando === "grafica") {
    const familia = (o) => (o.nombre.endsWith("portátil") ? "De portátil" : o.nombre.startsWith("RX") ? "AMD de sobremesa" : "NVIDIA de sobremesa");
    grupos = ["NVIDIA de sobremesa", "AMD de sobremesa", "De portátil"].map((f) => [f, datos.graficas.filter((o) => familia(o) === f)]);
  } else {
    grupos = [["", [...datos.juegos].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"))]];
  }
  const filas = grupos.map(([titulo, lista]) => [titulo, lista.filter((o) => !texto || coincide(nombreLargo(o), texto))]).filter(([, lista]) => lista.length);
  $("resultados").innerHTML = filas.length
    ? filas.map(([titulo, lista]) => `${titulo ? `<h3>${titulo}</h3>` : ""}<ul>${lista.map((o) => `
      <li><a href="${buscando === "grafica" ? enlace(o.id, j.id) : enlace(g.id, o.id)}" ${o === g || o === j ? 'aria-current="true"' : ""}>
        ${o.cartel ? `<img src="${limpio(o.cartel)}" alt="" loading="lazy">` : ""}${limpio(o.nombre)}</a></li>`).join("")}</ul>`).join("")
    : `<p>No tenemos «${limpio(texto)}» todavía. Prueba con otra palabra o con menos letras.</p>`;
  $("resultados").classList.toggle("filtrado", Boolean(texto)); // marca el primero, que es el que elige Intro
  $("resultados").scrollTop = 0;
}
function abrirBuscador(que) {
  buscando = que;
  $("buscador-titulo").textContent = que === "grafica" ? "¿Qué gráfica tienes?" : "¿A qué quieres jugar?";
  $("busqueda").placeholder = que === "grafica" ? "Por ejemplo, 3060" : "Por ejemplo, GTA";
  $("buscador-ayuda").hidden = que !== "grafica";
  $("busqueda").value = "";
  pintarResultados();
  $("buscador").showModal();
  $("busqueda").focus();
  // Sin haber escrito nada, la lista se abre por lo que ya está elegido.
  const actual = document.querySelector("#resultados [aria-current]");
  if (actual) $("resultados").scrollTop = actual.offsetTop - $("resultados").clientHeight / 2;
}
// Con las flechas se baja y se sube por la lista; Intro en la caja elige el primer resultado.
function teclasBuscador(e) {
  const lista = [...document.querySelectorAll("#resultados a")];
  const sitio = lista.indexOf(document.activeElement);
  if (e.key === "ArrowDown" && lista.length) { e.preventDefault(); lista[Math.min(sitio + 1, lista.length - 1)].focus(); }
  if (e.key === "ArrowUp" && sitio >= 0) { e.preventDefault(); (lista[sitio - 1] ?? $("busqueda")).focus(); }
  if (e.key === "Enter" && document.activeElement === $("busqueda")) {
    e.preventDefault();
    if ($("busqueda").value.trim()) lista[0]?.click();
  }
}

// Muestra la barra al salir de la portada y marca la sección en la que estamos.
const SECCIONES = ["inicio", "comparar", "misjuegos", "metodo"];
function situar() {
  $("atajos").classList.toggle("visible", $("inicio").getBoundingClientRect().bottom < 120);
  // La actual es la última que ya ha pasado de la zona alta de la pantalla...
  let actual = SECCIONES.filter((id) => $(id).getBoundingClientRect().top <= innerHeight * 0.4).at(-1);
  // ...salvo al llegar al final, donde siempre es la última aunque sea corta.
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) actual = "metodo";
  document.querySelectorAll("#atajos div a").forEach((a) => {
    if (a.dataset.ir === actual) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
}

// Copia la dirección de esta respuesta para pegarla en un foro o un chat.
async function copiar() {
  const { g, j } = elegido();
  const boton = $("copiar");
  try {
    await navigator.clipboard.writeText(location.origin + location.pathname + enlace(g.id, j.id));
    boton.textContent = "Enlace copiado";
  } catch {
    boton.textContent = "No se ha podido copiar"; // algunos navegadores lo bloquean
  }
  setTimeout(() => { boton.textContent = "Copiar enlace"; }, 2500);
}

// Actualiza toda la página con lo elegido.
let turno = 0; // si se elige otra cosa mientras cargan los datos, lo anterior ya no se dibuja
async function pintar() {
  const { g, j } = elegido();
  const mio = ++turno;
  try {
    await completar(g, j);
  } catch {
    if (mio === turno) $("respuesta").innerHTML = "<p>No se han podido cargar los datos. Recarga la página para intentarlo de nuevo.</p>";
    return false;
  }
  if (mio !== turno) return false;
  $("grafica").textContent = g.nombre;
  $("juego").textContent = j.nombre;
  $("grafica").setAttribute("aria-label", `${g.nombre}. Cambiar de gráfica`);
  $("juego").setAttribute("aria-label", `${j.nombre}. Cambiar de juego`);
  cambiarFondo(j.fondo, j.cartel);
  document.title = `¿Me sirve una ${g.nombre} para ${j.nombre}? Merece Jugar`;
  ajustarTodo();
  pintarRespuesta(g, j);
  pintarComparacion(g, j);
  const sirven = pintarMisJuegos(g, j);
  $("eleccion").textContent = `${g.nombre} para ${j.nombre}`;
  $("ir-comparar").textContent = "Comparar con otras gráficas";
  $("ir-juegos").textContent = sirven > 1 ? `Ver los ${sirven} juegos para los que te sirve` : "Ver qué más puedes jugar";
  $("acciones").hidden = false;
  prepararMovimiento();
  return true;
}

// Arranque: carga los datos, prepara los botones y se queda atento a los cambios.
async function arrancar() {
  prepararTema(); // lo primero, para que el botón funcione aunque fallen los datos
  try {
    datos = await traer("datos/indice.json");
    for (const j of datos.juegos) j.cartel = imagen(j.cartel);
  } catch {
    $("respuesta").innerHTML = "<p>No se han podido cargar las opiniones. Recarga la página para intentarlo de nuevo.</p>";
    return;
  }
  $("fecha").textContent = new Date(datos.fecha).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });

  // Los nombres de la frase abren el buscador. Cada resultado es un enlace, y al pulsarlo
  // cambia la dirección; eso vuelve a dibujar la página.
  $("grafica").addEventListener("click", () => abrirBuscador("grafica"));
  $("juego").addEventListener("click", () => abrirBuscador("juego"));
  $("busqueda").addEventListener("input", pintarResultados);
  $("buscador").addEventListener("keydown", teclasBuscador);
  // Las dos ventanas se cierran con su botón y también al pulsar fuera de ellas.
  for (const ventana of document.querySelectorAll(".ventana")) {
    ventana.addEventListener("click", (e) => { if (e.target === ventana || e.target.closest(".cerrar")) ventana.close(); });
  }
  $("copiar").addEventListener("click", copiar);

  // Un solo vigilante para todos los enlaces, también los que se vuelven a dibujar.
  document.addEventListener("click", (e) => {
    const boton = e.target.closest("[data-abrir]");
    if (boton) return desplegar(boton.dataset.abrir);
    if (e.target.closest("#ver-todas")) return abrirTodas();
    const a = e.target.closest("a");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; // abrir en otra pestaña sigue funcionando
    if (a.dataset.ir) {
      e.preventDefault();
      irA(a.dataset.ir);
    } else if (a.hash.startsWith("#/")) {
      cerrarVentanas(); // por si se ha elegido desde una de ellas
      guardarSitio();
      if (a.hash === location.hash) irA("inicio"); // es lo que ya se está viendo: subimos a la respuesta
    }
  });

  // Nos encargamos nosotros de la altura al ir hacia atrás, porque la página se vuelve a dibujar.
  history.scrollRestoration = "manual";
  const recordar = () => { if (history.state?.abiertos) abiertos = new Set(history.state.abiertos); };
  recordar();
  addEventListener("hashchange", async () => {
    cerrarVentanas(); // al pulsar Atrás con una abierta, hablaría de lo que ya no se está viendo
    recordar();
    if (!(await pintar())) return;
    scrollTo(0, history.state?.y ?? 0); // si volvemos atrás, al mismo sitio; si es nueva, arriba
    situar();
  });
  addEventListener("scroll", () => {
    situar();
    clearTimeout(espera);
    espera = setTimeout(guardarSitio, 150); // cuando deja de moverse
  }, { passive: true });
  await pintar();
  if (history.state?.y) scrollTo(0, history.state.y); // al recargar, tampoco se pierde el sitio
  situar();
  // Volvemos a medir cuando llega la tipografía y cuando cambia el tamaño de la ventana.
  document.fonts.ready.then(ajustarTodo);
  addEventListener("resize", ajustarTodo);
}
arrancar();
