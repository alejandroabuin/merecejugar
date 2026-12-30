# ¿Me sirve mi gráfica para este juego?

Web en español que responde con opiniones de Steam de jugadores que tienen la misma gráfica, cruzadas con los requisitos oficiales del juego. Solo se guardan totales: ningún nombre ni texto de nadie.

No tiene relación con Valve ni con Steam.

## Qué hay en cada sitio

| Archivo | Para qué sirve |
|---|---|
| `web/` | La página que ve la gente |
| `web/datos/` | Los datos que lee la página. Los crea el programa: no se tocan a mano |
| `listas.mjs` | Las gráficas y los juegos que aparecen |
| `potencia.mjs` | La potencia aproximada de cada gráfica |
| `palabras.mjs` | Cómo se reconoce una queja de rendimiento |
| `recoger-datos.mjs` | El programa que pregunta a Steam |
| `.github/workflows/actualizar.yml` | La tarea que lo lanza sola todos los lunes |

## Puesta en marcha en GitHub

1. En la pestaña **Actions**, abre **Actualizar datos**, pulsa **Run workflow** y elige **probar**. En un par de minutos dice si Steam contesta desde GitHub.
2. Si sale bien, repite y elige **actualizar**. Tarda entre media hora y una hora. Desde ahí se hace sola cada lunes.
3. Para publicar la web: en **Settings > Pages**, elige **GitHub Actions** como origen. Después, en **Settings > Secrets and variables > Actions > Variables**, crea `PUBLICAR` con el valor `si`. Por último, lanza la tarea con **publicar**.

## Si algo falla

- Si falla alguna pregunta suelta, se usa el dato de la semana anterior.
- Si falla más del 2 %, o llegan muchas menos opiniones que la última vez, la web no se toca y la tarea sale en rojo en **Actions**.

## Añadir una gráfica o un juego

- **Un juego:** su número de Steam en `listas.mjs`. Es el que sale en la dirección de su página en la tienda.
- **Una gráfica:** su nombre en `listas.mjs` y su potencia aproximada en `potencia.mjs`.
