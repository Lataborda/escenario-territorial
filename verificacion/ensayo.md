# Ensayo general y video del recorrido (etapa 14.b.b.b.b.a)

Procedimiento para el MacBook Air: video de respaldo del recorrido, ensayo cronometrado de M0 a M6 con la vista del presentador y prueba del respaldo. Duración estimada: 1 hora y 10 minutos. Criterio de la etapa 14 (`PLAN.md`): ensayo entre 36 y 40 minutos.

## Preparación (lista del día)

1. En la carpeta del proyecto (`Prueba Oral/escenario-territorial`), traer la rama con `git pull`. `npm ci` solo hace falta si cambió `package-lock.json` (sin cambios desde la 13.b).
2. Equipo conectado a la corriente, modo Concentración activo y las demás aplicaciones cerradas. Pantalla del MacBook, sin monitor externo.
3. Ejecutar `npm run presentar`. Se abren la vista principal (`http://localhost:4320/#calidad=media`) y la del presentador (`http://localhost:4320/presentador.html`).
4. Zoom de Chrome al 100 % en la vista principal (Cmd+0) y herramientas del desarrollador cerradas.

## Paso 1. Video del recorrido (10 minutos)

1. No tocar la vista del presentador durante la grabación: sus botones mueven la vista principal.
2. Iniciar la grabación de toda la pantalla (Mayús+Cmd+5, «Grabar toda la pantalla», «Grabar»).
3. En la vista principal, escribir `http://localhost:4320/#recorrido=6&calidad=media` y recargar (Cmd+R). Pulsar F enseguida para la pantalla completa: el recorrido espera 6 s en P01 y la tecla F no lo detiene.
4. No tocar el equipo. El recorrido avanza solo por los 42 estados, con sus vuelos y 6 s en cada uno (de 6 a 7 minutos). Cualquier otra tecla o un clic lo detiene. Dejar el puntero en un borde de la pantalla.
5. Cuando P26 lleve sus 6 s, detener la grabación desde el ícono de la barra de menús.
6. En QuickTime, recortar el inicio y el final (Edición, Recortar) y guardar como `recorrido-escenario-2026-12-09.mov`.
7. Guardar el video fuera del repositorio: en Google Drive, carpeta `Prueba Oral/Respaldo` (nueva), y una copia en el disco del MacBook.
8. Ver el video completo una vez y anotar la duración, el tamaño y cualquier corte, salto o rótulo ilegible.

## Paso 2. Ensayo cronometrado (40 minutos)

Condiciones del día, si es posible: la pestaña de la vista principal compartida en Meet (forma A), un segundo dispositivo como receptor y la ventana flotante de Meet apartada de la maqueta.

1. En la vista principal, escribir `http://localhost:4320/#calidad=media` y recargar. Queda en P01.
2. En la vista del presentador, pulsar «Reiniciar» si el cronómetro guarda tiempo de una prueba anterior (el registro sobrevive a la recarga).
3. Al empezar a hablar, pulsar «Iniciar». Avanzar desde la vista del presentador (flecha derecha o los botones). Hablar como el día de la prueba, con la actividad de P19 completa (preajustes y condiciones) y sin abrir el banco de respuestas.
4. Con más de 1 minuto de retraso acumulado, la alerta propone las paradas saltables (P12, P15 y P23). Anotar las que se salten.
5. Si hay una interrupción, pulsar «Pausar» y luego «Continuar».
6. Al terminar P26, pulsar «Pausar». Tomar una captura de la tabla del cronómetro (Mayús+Cmd+4) y pegarla en la sesión de Claude.
7. Anotar las paradas donde el tiempo se alargó o sobró, los textos de fichas, rótulos o paneles que estorbaron o faltaron, las fallas o la lentitud, y las preguntas que surgieron.

Metas del guion por momento (minutos): M0 3, M1 6, M2 7, M3 8, M4 8, M5 5 y M6 3 (40 en total). Si el ensayo excede 36 minutos, se recortan las paradas saltables (decisión D6).

## Paso 3. Respaldo sin servidor (5 minutos)

1. Abrir `respaldo/index.html` con doble clic: las 46 imágenes avanzan con las flechas. El día de la prueba queda abierto en segundo plano.
2. Abrir `vista-previa/escenario.html` con doble clic: la maqueta carga sin servidor (archivo único).
3. Confirmar que el prototipo Hyperframes abre (carpeta `Prueba Oral/Prototipo_Hyperframes`).

## Resultados

Ensayo del 2026-12-09 (etapa 14.b.b.b.b.a).

| Prueba | Resultado |
|---|---|
| Video (archivo, duración, tamaño y ubicación) | Pendiente |
| Ensayo: tiempo total | Pendiente |
| Ensayo: tiempo por momento (M0 a M6) | Pendiente |
| Paradas saltadas | Pendiente |
| Observaciones de tiempos y textos | Pendiente |
| Respaldo, archivo único y prototipo Hyperframes | Pendiente |

Con la captura del cronómetro y las observaciones, la sesión registra los tiempos en `BITACORA.md`, ajusta en `contenido/` los minutos y los textos que Alejandro pida y marca el criterio del ensayo en `PLAN.md`.
