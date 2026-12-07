# Prueba guiada en videoconferencia (etapa 13.b)

Procedimiento para comprobar en el MacBook Air los tres criterios de la etapa 13 (`PLAN.md`): 45 cuadros por segundo o más compartiendo pantalla, texto legible en el receptor a 720p y cero solicitudes de red. Duración estimada: 45 minutos. Las herramientas son de la etapa 13.a y solo se activan con un parámetro en la dirección.

## Preparación

1. Equipo conectado a la corriente, modo Concentración activo (sin notificaciones) y las demás aplicaciones cerradas.
2. Navegador: el mismo del día de la prueba. La memoria de JavaScript solo se informa en Chrome.
3. En la carpeta del proyecto, traer la rama y ejecutar `npm run presentar`. Se abren la vista principal (desde la 13.b, `http://localhost:4320/#calidad=media`) y la del presentador. Usar la dirección que imprime la terminal si el puerto cambia. Para medir la calidad alta, `npm run presentar -- --calidad=alta`.
4. Zoom de Chrome al 100 % en la pestaña de la vista principal (Cmd+0). Chrome guarda el zoom por perfil y por sitio; con el 80 % la página se dibuja con un 56 % más de píxeles (13.b).
5. Ventana de la vista principal en la pantalla del MacBook, sin monitor externo y con las herramientas del desarrollador cerradas durante la medición.
6. Reunión en la plataforma de la notificación (o Meet si aún no se conoce), con un segundo dispositivo unido como receptor (teléfono, tableta u otro computador). En el receptor, el contenido compartido a pantalla completa y, si la plataforma lo permite, la resolución en 720p.

## Paso 1. Medición compartiendo pantalla (45 cuadros por segundo)

1. Compartir la pestaña de la vista principal en la reunión («Presentar ahora», «Una pestaña»). Chrome pasa solo a esa pestaña.
2. En la pestaña compartida, escribir la dirección `http://localhost:4320/#medicion=3&calidad=media` (calidad del día desde la 13.b) y recargar (Cmd+R). La medición empieza sola al terminar la carga. Con `#medicion=3` sola, mide la calidad alta.
3. No tocar el equipo durante unos 5 minutos ni cambiar de ventana: con la pestaña tapada o en segundo plano, Chrome deja de dibujar y el informe muestra pausas de varios segundos. La medición recorre los 42 estados con sus vuelos: en cada uno mide el vuelo, 3 s en reposo y el costo del cuadro. Si un estado queda bajo 45 cuadros por segundo en la calidad alta, lo mide también en la media y la liviana. Esc la detiene.
4. Al terminar aparece el panel «Medición del rendimiento». Pulsar «Descargar informe»: guarda `medicion-AAAA-MM-DD-HHMM.md` en Descargas. Copiarlo a `verificacion/mediciones/` (carpeta nueva) o pegarlo en la sesión de Claude.
5. Repetir la medición sin compartir pantalla, para comparar.
6. Para medir un grupo de paradas: `#medicion=3&paradas=P06,P07,P19`. Para medir toda la calidad media: `#medicion=3&calidad=media`.

Lectura del informe:

- «Criterio de 45 cuadros/s: cumplido en reposo y en vuelo» resuelve el criterio.
- La pantalla limita los cuadros a su refresco (60). La columna «Costo (ms)» mide el margen: con 22 ms o menos el equipo sostiene 45 cuadros por segundo.
- Las filas resaltadas quedan bajo el umbral. Las columnas «Reposo en media» y «Reposo en liviana» indican qué calidad sostiene ese estado.
- La memoria al empezar y al terminar debe quedar parecida; un crecimiento grande indica una fuga.

## Paso 2. Detección de calidad al arrancar

La detección baja la calidad un nivel si el arranque queda bajo un umbral (hoy 30 cuadros por segundo).

1. Con la pantalla compartida, abrir `http://localhost:4320/` y recargar. Anotar si aparece el aviso «Calidad media. Tecla V para cambiarla».
2. Repetir con `http://localhost:4320/#deteccion=45` (umbral de la prueba) y anotar el aviso.

## Paso 3. Legibilidad en el receptor (texto legible a 720p)

La letra que llega al receptor depende de lo que se comparte:

- Forma A, pestaña con la ventana maximizada (sin pantalla completa): la vista mide cerca de 16:9 y 1 rem llega a unos 16 px en 720p.
- Forma B, pantalla completa (tecla F) y toda la pantalla compartida: la vista mide 16:10 y 1 rem llega a 14,4 px en 720p.

El informe de la medición del paso 1 da la cifra exacta de la ventana usada. Las capturas `verificacion/capturas/receptor-*.jpg` simulan la forma B (reducción a 1152×720 y compresión).

En cada forma, avanzar desde la vista del presentador y leer desde el segundo dispositivo:

| Estado | Qué leer |
|---|---|
| P01 | Ficha de sesión, a la izquierda |
| P06 | Ficha de la derecha y leyenda de coberturas |
| P14 paso 4 | Contraste del cierre de las lentes |
| P19 | Panel de condiciones, pregunta de la actividad y diagrama (tecla D) |
| P23 | Panel de TAPE |
| P26 | Tarea y pregunta en pantalla |

Anotar los textos que no se leen y en qué forma. Si en la forma A todo se lee, se comparte la pestaña el día de la prueba. Si no se lee en ninguna forma, la sesión de la 13.b reabre la letra en 16:10 (subirla exige rehacer la disposición del diagrama y de varios rótulos; detalle en `BITACORA.md`, entrada de la 13.a).

## Paso 4. Solicitudes de red

1. En la vista principal, abrir las herramientas del desarrollador (Cmd+Opción+I), pestaña «Red», y recargar.
2. Confirmar que todas las solicitudes van a `localhost`. La verificación automática ya lo comprueba en cada cierre («externas: ninguna» en `verificacion/informe.md`).

## Paso 5. Video del recorrido

1. Iniciar la grabación de toda la pantalla (Mayús+Cmd+5, «Grabar toda la pantalla», «Grabar»).
2. En la vista principal, abrir `http://localhost:4320/#recorrido=6` y recargar. Pulsar F enseguida para la pantalla completa: el recorrido espera 6 s en P01 y la tecla F no lo detiene.
3. El recorrido avanza solo por los 42 estados, con sus vuelos y 6 s en cada uno (unos 6 minutos). Cualquier otra tecla o un clic lo detiene. Dejar el puntero en un borde.
4. Al llegar a P26, detener la grabación desde el ícono de la barra de menús. Recortar el inicio en QuickTime (Edición, Recortar).
5. Guardar el video fuera del repositorio, junto a la copia del respaldo.

## Resultados

Prueba del 2026-12-07 (etapa 13.b). Informes en `verificacion/mediciones/`.

| Prueba | Resultado |
|---|---|
| Plataforma, navegador y receptor | Google Meet; Chrome 158 en el MacBook Air M1 (perfil con la barra de pestañas a un lado); receptores: un teléfono y un computador unidos con otra cuenta |
| Medición compartiendo pantalla, calidad media (`medicion-2026-12-07-1145.md`) | Criterio cumplido en reposo y en vuelo: reposo mínimo 59,7 (P02), vuelo mínimo 55,1 (P20), costo máximo 11,8 ms (mediana 10,2); ventana 1384×844 |
| Medición compartiendo pantalla, calidad alta (`medicion-2026-12-07-1122.md`) | No cumplido: 24 estados en reposo y 23 vuelos bajo 45; costo mediano 29,5 ms; ventana 1730×1055 (zoom de Chrome al 80 %) |
| Medición sin compartir pantalla, calidad alta (`medicion-2026-12-07-1057.md`, P01 a P16) | 60 en reposo y de 55 a 60 en vuelo, costo de 13 a 22 ms; ventana 1440×900. Desde P17 la pestaña pasó a compartirse y el costo subió a 25 a 35 ms |
| Aviso de la detección con el umbral de 30 y con el de 45 | No probado. Con `#calidad=` en la dirección la detección no corre; con la alta compartiendo, P01 midió 54,7 en reposo, sobre los dos umbrales |
| Legibilidad en la forma A (textos que no se leen) | Ninguno: rótulos, fichas y paneles legibles en el teléfono (nítido) y en el computador (algo más suave); letra en el receptor a 720p calculada en 14,8 px |
| Legibilidad en la forma B (textos que no se leen) | No probada; el día de la prueba se comparte la pestaña |
| Solicitudes de red | Ninguna externa: 0 de 9 con el filtro `-domain:localhost` en la pestaña «Network» |
| Video (archivo y duración) | Pendiente; pasa a la etapa 14.b.b.b.b |

Otros informes guardados: `medicion-2026-12-07-1033.md` (monitor externo de 2560×1080, pausas de hasta 70 s y uso compartido iniciado en P16) y `medicion-2026-12-07-1159.md` (herramientas del desarrollador abiertas, ventana de 829×844). No cuentan para el criterio.

Decisiones que salen de la prueba:

- Qué se comparte el día de la prueba (forma A o B).
- Calidad del día: alta, o fijarla con `#calidad=media` si la alta no sostiene 45 cuadros por segundo compartiendo pantalla.
- Umbral de la detección al arrancar (hoy 30; `DETECCION.umbral` en `src/escena/deteccion.js`).
- Letra en 16:10: mantenerla o subirla.

Con los informes y esta tabla, la sesión de la 13.b registra las cifras en `BITACORA.md`, ajusta el umbral si hace falta y marca los criterios de la etapa 13 en `PLAN.md`.
