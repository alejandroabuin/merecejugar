// Este archivo decide si una opinión habla de cómo VA el juego (fluidez, cierres...)
// y si lo hace para quejarse o para bien. Es una pista automática, no una medición.

// Frases en las que alguien niega un problema: "sin tirones", "no crashes".
// Se miran primero, porque contienen la palabra mala pero dicen algo bueno.
const PROBLEMA_NEGADO =
  /\b(?:sin|ning[uú]n|cero|no|not|never|zero|without|0|nunca|no hay|no tiene|no tengo|little to no|don'?t have|haven'?t had|any)\s+(?:un |una |any |a single |single |solo |s[oó]lo |ni un |more |me |se |ha |had |have |has )*(?:tir[oó]n(?:es)?|lag\w*|stutter\w*|crash\w*|bajones|ca[ií]das? de (?:fps|frames)|(?:fps|frame) ?drops?|freez\w*|cierres|performance (?:issues?|problems?)|problemas? de rendimiento)/gi;

// Frases que describen un problema de rendimiento.
const QUEJA = new RegExp(
  [
    // Mala optimización (que el juego aprovecha mal el ordenador)
    "(?:mal|mala|p[eé]sima|nula|horrible|poca|fatal) (?:mente )?optimi[sz]a\\w*",
    "optimi[sz]aci[oó]n (?:es |est[aá] )?(?:muy )?(?:mal\\w*|p[eé]sima|horrible|nula|fatal|terrible|asco)",
    "(?:poor|bad|terribl|horribl|awful|atrocious)\\w* optimi[sz]\\w*",
    "optimi[sz]ation (?:is |was )?(?:still |so |very |really |absolutely )?(?:bad|poor|terrible|awful|horrible|trash|garbage|shit|ass)",
    "un-?optimi[sz]ed", "not (?:well |very |properly )?optimi[sz]ed", "sin optimizar",
    "no est[aá] (?:bien |nada )?optimizado", "needs? (?:better |more )?optimi[sz]ation",
    // Tirones, bajadas de imágenes por segundo y congelaciones
    "tirones", "stutter\\w*", "bajones de (?:fps|frames|rendimiento)", "ca[ií]das? de (?:fps|frames)",
    "(?:fps|frame) ?(?:rate )?drops?", "drops? (?:in )?(?:fps|frames)", "low fps", "pocos fps",
    "\\blag(?:s|gy|ging|azos?|uea\\w*)?\\b", "se congela", "freez(?:es|ing)", "va a trompicones",
    // Cierres inesperados
    "crash(?:es|ed|ing|ea\\w*|eos?)?\\b", "se (?:me )?(?:cierra|cuelga)", "cierres inesperados",
    // Rendimiento malo dicho tal cual
    "(?:bad|poor|terrible|awful|horrible) performance", "performance (?:issues?|problems?|is (?:bad|poor|terrible|awful|horrible))",
    "(?:mal|p[eé]simo) rendimiento", "falta (?:de )?optimi[sz]aci[oó]n", "nada optimizado", "barely runs?", "(?:fix|improve) the (?:\\w+ )?(?:performance|fps)", "drops frames", "optimi[sz]e (?:your|the|this) ", "problemas? de rendimiento", "runs? (?:like (?:shit|crap|ass|garbage)|terribl\\w*|poorly|bad(?:ly)?)",
  ].join("|"),
  "i",
);

// Frases que dicen que el juego va bien.
const ELOGIO = new RegExp(
  [
    "(?:bien|buena|excelente|gran|perfecta(?:mente)?|incre[ií]ble(?:mente)?) optimi[sz]a\\w*",
    "(?:well|great|good|amazing|perfectly|incredibly|excellent)(?:ly)? optimi[sz]\\w*",
    "(?:buen|excelente|gran) rendimiento", "(?:good|great|excellent|solid|amazing) performance",
    "runs? (?:\\w+ )?(?:great|well|smooth\\w*|fine|perfect\\w*|good|amazing\\w*|flawless\\w*)",
    "(?:va|corre|funciona|tira|mueve) (?:muy |s[uú]per |bastante )?(?:fluido|perfecto|bien|genial|de lujo|suave|estable)",
    "(?:stable|estables?|solid|constant|a|at) (?:60|75|90|100|120|144) ?fps", "(?:60|75|90|100|120|144) ?fps (?:stable|estables?|constantes?)",
  ].join("|"),
  "i",
);

// Señales de que se habla del pasado: "al salir iba mal, ahora va bien".
const PASADO = /\b(?:at|on|since|after|from|the) (?:release|launch)|release state|used to|al principio|al salir|cuando sali[oó]|de salida|lanzamiento\b/i;

// Devuelve "queja", "bien" o null (la opinión no habla de rendimiento).
export function clasificar(texto, recomienda) {
  // Quitamos los problemas negados y recordamos si había alguno.
  const limpio = texto.replace(PROBLEMA_NEGADO, " ");
  const negaba = limpio !== texto;
  // Si queda alguna queja, manda la queja: preferimos avisar de más que de menos.
  // Excepción: quien recomienda el juego y habla de cómo iba al salir no cuenta como queja.
  if (QUEJA.test(limpio)) return recomienda && PASADO.test(limpio) ? null : "queja";
  if (negaba || ELOGIO.test(limpio)) return "bien";
  return null;
}
