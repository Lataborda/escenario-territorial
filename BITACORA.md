# Bitácora del escenario territorial

## Estado actual

Resumen para abrir sesión. El detalle de cada etapa está en su entrada del registro; no repetirlo aquí.

- Etapa siguiente: Etapa 14.b.b.b.b (`PLAN.md`, etapa 14, división): video del recorrido con `#recorrido=6&calidad=media`, ensayo cronometrado M0 a M6 de 36 a 40 minutos con la vista del presentador, cierre de las demás fuentes `verificar` y `falta`, fichas y respuestas en `revisado`, etiqueta `version-prueba-oral`, copias fuera del proyecto y lista de chequeo del día. Pide el MacBook Air y a Alejandro; puede hacerse como prueba guiada desde una sesión en la nube, como la 13.b. Para cerrar las demás fuentes, subir antes a Drive los textos que faltan (lista en la entrada del 2026-12-09).
- Ajuste del plan del 2026-11-22 (`PLAN.md`, sección 6): campesinado con figura territorial (zona de reserva campesina) y supuesto H8 sobre la tierra; soberanía alimentaria en el resultado final; Mier y Terán et al. (2018) como fuente de C1 a C8; transformación en manos de la organización (economía propia) en P21 y TAPE en P23; P25 con las instancias territoriales de la política; pregunta orientadora con «excelencia predial»; demostración sin C8 en P19; banco de respuestas en la etapa 14; vocabulario de la economía de la transición (sección 6.3 y `CLAUDE.md`). Catorce ajustes (A1 a A14) repartidos en las etapas 10.b, 11, 12 y 14, y la opcional O7 con condición de fuente. A1 a A4, hechos en la 10.b.a; A10, en la 11.a; A5 a A7, en la 11.b; A8 y A9, en la 11.c; A11 a A13, en la 12. A14 (banco de respuestas), en la 14.a. Queda la opcional O7.
- Última sesión: 2026-12-08 y 09, etapa 14.b.b.b.a (Ley 2294 de 2023, Decreto 780 de 2024 y Acto Legislativo 01 de 2023), cerrada: las tres normas en `en carpeta`, R6 con localizador por artículo y la Sentencia C-364 de 2026 en su apoyo. Línea base correcta al abrir (informe del 2026-12-08T23:58Z; commit `74e37e5`).
- Fecha y ritmo: la prueba oral será en enero de 2027 (dato de Alejandro, 2026-11-10; falta la notificación con fecha y plataforma). Ritmo pausado para cuidar el cupo: una etapa por sesión, sin modo continuo salvo indicación, y revisión de Alejandro entre etapas.
- Avance: etapas 0 a 13, la 14.a, la 14.b.a, la 14.b.b.a y la 14.b.b.b.a cerradas (hitos A y B completos en lo técnico; hito C completo en lo técnico, falta el ensayo cronometrado de Alejandro). Las 26 paradas tienen módulo propio: P03 a P25 con dibujo en la maqueta y P01, P02 y P26 con los paneles de la etapa 12; 55 de 55 capas de `territorio.json` con módulo.
- Medición en el equipo de la prueba (13.a): `#medicion=3` recorre los 42 estados y mide el vuelo, el reposo sin tope, el costo del cuadro con la tarjeta gráfica sincronizada y la memoria, con remedición en media y liviana bajo 45 cuadros por segundo; entrega un informe en Markdown. Reemplaza las cifras pendientes con la tecla R (P03, P06, P07 y P08 a P11).
- Prueba guiada del 2026-12-07 (13.b; resultados en `verificacion/prueba-videoconferencia.md` e informes en `verificacion/mediciones/`): MacBook Air M1, Chrome 158 y Meet. Compartir la pestaña suma unos 12 ms por cuadro. Sin compartir, la calidad alta sostiene 60 cuadros por segundo; compartiendo, queda en una mediana de 44,7 en reposo y 40,5 en vuelo. La calidad media compartiendo cumple el criterio en los 42 estados (reposo mínimo 59,7, vuelo mínimo 55,1, costo mediano 10,2 ms). `npm run presentar` abre en calidad media (`--calidad=` la cambia). Día de la prueba: pestaña compartida (forma A), zoom de Chrome al 100 % y pantalla del MacBook.
- Rendimiento (tabla en `verificacion/informe.md`, sección «Rendimiento»): con la cámara quieta, 1,25 M de triángulos por cuadro en la vista general (antes de la 7.c, 1,93 M) y 1,2 a 1,8 M de cerca tras la 7.d (antes de la 7.c, 3,7 a 5,4 M); 30 cuadros por segundo con la cámara quieta y 60 en movimiento. Calidad (tecla V; sección «Calidad» del informe): la media baja P06 a 0,69 M y P07 a 1,62 M; la liviana queda entre 0,57 y 0,89 M. Alejandro (antes de la 7.c.a): en el MacBook Air M1 corre bien, «tal vez un poco lento»; en un equipo antiguo no corre bien. Cifra de Alejandro del 2026-11-14 (versión anterior a la 7.c.b): vista general a 60 cuadros por segundo, 16,7 ms por cuadro y 17,7 ms el peor, con todos los efectos y relación de píxeles 1,5; 60 es el refresco de la pantalla, así que no mide el margen. La medición de la 13.b reemplaza la cifra de la tecla R en P03, P06, P07 y P08 a P11; queda probar la detección en el equipo antiguo (abrir sin `#calidad=` en la dirección). Flujos de la 8.a (sección «Procesos supraprediales» del informe): cada capa suma entre 3,7 y 11,8 mil triángulos y de 4 a 6 llamadas de dibujo; mientras hay un flujo visible la escena se dibuja de continuo (hasta 60 cuadros por segundo en la calidad alta y 30 en las demás). Capas de la 8.b (sección «Radios, prácticas de conservación y síntesis»): cada capa de radios suma 8,5 mil triángulos y 4 llamadas, y las prácticas de conservación 3,3 mil y 8. Capas de la 9.a (sección «Actores y red»): capas quietas, sin dibujo continuo; límites administrativos 14,3 mil triángulos y 4 llamadas, polígono de la red 18,9 mil y 4, enlaces de comercio 7,7 mil y 4, enlaces de garantía 3 mil y 5, mercados 1 llamada sin triángulos. Panel de la 10.a: HTML, sin triángulos; en P19 el cuadro va de 1,27 M de triángulos y 44 llamadas (S0 y S1) a 2,19 M y 72 (S3). Capas de la 10.b.b (sección «Teoría de cambio» del informe): fincas como islas 4,2 mil triángulos y 2 llamadas, corredor incompleto 0,9 mil y 2, actores por efecto 3 llamadas sin triángulos, detonantes sin geometría (rótulo HTML). Capas de la 9.b: lindero resaltado 5,7 mil y 2, figuras territoriales 8,1 mil y 12, marcadores de actores 6 llamadas sin triángulos, enlaces de conocimiento, semillas y gobernanza 7,1 mil y 9, proximidades 2,7 mil y 5, compras públicas 1,3 mil y 5. Capas de la 11.b: figuras territoriales con la zona de reserva campesina 11,2 mil y 16; mecanismos de bloqueo 3,5 mil y 6; economía propia 1,7 mil y 6. Capas de la 11.c: registro de iniciativas y horizonte territorial sin triángulos (solo rótulos); IPPTA 1,3 mil y 2; finca evaluada de P23 con 2 llamadas (la resta da −17,2 mil triángulos porque, al apagar la capa, se cierra el panel de TAPE y la vista se recentra). Etapa 12: ficha de sesión, tarea y pregunta en HTML, sin triángulos ni llamadas.
- Qué hay construido (módulo y etapa de referencia):
  - Terreno, ríos, bloque y 33 anclas, con `alto` opcional (`src/terreno/`; etapas 2 y 7.a).
  - Coberturas por escenario S0 a S3, vegetación en dos niveles de detalle, caña con matas cercanas, mosaico de ladera (`src/coberturas/`; 5.a a 5.c.b). Vías, ciudad y cabeceras (`src/vias/`, `src/asentamientos/`; 5.b).
  - Luz de diorama: sombra suave, viento, oclusión ambiental y miniatura; `#ao`, `#mini`, `#viento`; teclas M, V y R (`src/escena/`; 5.c.c).
  - Rendimiento: sombra a pedido (`src/escena/pedidos.js`), ritmo del dibujo y `#cps=` (`src/escena/ritmo.js`), vegetación y caña limitadas al encuadre (`src/coberturas/instancias.js`, `cana.js`, `detalle.js`); 7.c.a. Calidad `alta`, `media` y `liviana` en el estado (`src/calidad.js`), tecla V, `#calidad=` y `#deteccion=` en el hash, detección al arrancar (`src/escena/deteccion.js`) y aviso «Cargando…» (`index.html`); 7.c.b. Mata de caña en cinta (`src/coberturas/mata.js`) y material mate con interruptor (`src/escena/material.js`); 7.d.
  - Fincas tipo F1 a F4, lindero, conectores, EEP y resaltado menor y mayor (`src/fincas/`, `contenido/fincas.json`; 6.a). Índice EAP con sus dos grupos, cotejado con León-Sicard (2021) (`src/ui/eap.js`, `contenido/eap.json`; 6.b).
  - Finca de piedemonte con policultivo y monocultivo, niveles de la fig. 3.1 en cuatro pasos con cámara propia, interacciones, corte de suelo en la finca faro y panel de materia orgánica, cotejados (`src/lote/`, `contenido/lote.json`; 7.a y 7.b).
  - Flujos de los procesos supraprediales: partículas sobre curvas en la superposición, con reloj propio, leyenda y rótulos; agua y sedimentos (P09), nutrientes con retorno en S3 (P10) y semillas entre custodios (P11) (`src/flujos/`, `src/ui/flujos.js`, `contenido/procesos.json`; 8.a). Radios desde parches de hábitat detectados en la cobertura del escenario (P08, dos pasos; `radios.js`, `parches.js`), prácticas de conservación sobre las curvas de nivel de la finca F3 (paso de ladera de P09; `practicas.js`) y panel de escala mínima (P12; `src/ui/escala-minima.js`, datos en `contenido/escalas.json`); 8.b.
  - Red de actores: mercados en las cabeceras (siete en S0 y S1; nueve en S2 y S3), enlaces por tipo de relación (comercio y garantía; conocimiento, semillas y gobernanza declarados para la 9.b), polígono del territorio de la red calculado de sus nodos, límite departamental resaltado y límites municipales esquemáticos, con leyenda «Red» y rótulos (`src/actores/`, bloque `red` de `contenido/actores.json`; 9.a). Marcadores de 14 de los 18 actores por categoría, figuras territoriales (resguardo, consejo comunitario y reserva natural sobre la finca faro), lindero resaltado de las cuatro fincas, enlaces de conocimiento, semillas y gobernanza (capa nueva `vinculos_actores`), proximidades y compras públicas (`marcadores.js`, `figuras.js`, `lindero.js`, `relleno.js`; 9.b). Sin enlaces en S0 ni S1. Comparte rótulos (`src/flujos/rotulos.js`) y panel de leyenda (`src/ui/flujos.js`) con los flujos. Zona de reserva campesina como cuarta figura, con contorno elíptico desde la extensión de su entidad (`figuras.js`, entidad `zrc`); mecanismos de bloqueo de P15 con el lindero de F4 y el abastecimiento del ingenio desde seis proveedores (`bloqueo.js`, bloque `bloqueo` de `actores.json`); organización de familias de la ladera (actor y nodo solo en S2 y S3) y relación `economia_propia` en su capa del mismo nombre (P21, segundo paso); 11.b. Escenas de datos (`src/actores/escena.js`, extraída de las lentes, y bloque `escenas` de `actores.json`): finca evaluada de P23, registro de iniciativas de P24, objetivo territorial e IPPTA de P25 (estilo `ippta`); 11.c.
  - Ficha de sesión, actividad y tarea (12): ficha de sesión a la izquierda en P01 (`src/ui/sesion.js`, 21 rem, capa `ficha_sesion`), tarea auténtica en P26 (`src/ui/tarea.js`, capa `tarea`) y pregunta en pantalla arriba al centro (`src/ui/pregunta.js`: pregunta orientadora con la capa `pregunta_detonante` en P02 y P26; pregunta de la actividad en modo actividad en P19; se oculta con el diagrama); estilos en `sesion.css`; textos en `paradas.json` (`ficha_sesion`, `tarea` y bloque `actividad` de P19). Presentador: sección de la actividad con el panel de condiciones abierto (`src/presentador/actividad.js`: preajustes, diagrama, diez interruptores y «Activar la siguiente» con la secuencia sugerida), órdenes `condicion`, `preajuste`, `diagrama` y `panel` (canal y sincronía; `fijarCondicion` en `src/reglas/reglas.js`), teclas T y D, línea de la pregunta en pantalla y alertas del cronómetro por momento (`src/presentador/alertas.js`; `aviso_previo_minutos` en `paradas.json`).
  - Pantalla del MacBook Air y prueba guiada (13.a): encuadre horizontal de 16:9 en pantallas más altas (`src/escena/escena.js`, `anguloVertical`: en 16:10 la escena se ve como en 16:9, con más mesa arriba y abajo). Recorrido de medición `#medicion=S` (`src/ui/medicion.js` y `medicion.css`, muestras en `src/escena/medida.js`, clave `medicion` del estado, sin tope en `ritmo.js` y `costo()` en `escena.js`): panel con resumen, tabla, «Copiar informe» y «Descargar informe». Recorrido automático `#recorrido=S` para el video (`src/navegacion/automatico.js`; F y los atajos con modificadoras no lo detienen); `#paradas=` limita los dos. Verificación a 1440×900 (`scripts/lib/revisar-receptor.mjs`) y de las herramientas (`revisar-videoconferencia.mjs`), llamadas desde `revisar-navegacion.mjs` (antes en `verificar.mjs`).
  - Banco de respuestas para el jurado (14.a): ocho preguntas en `contenido/respuestas.json` (respuesta de 60 palabras como máximo, apoyo, parada de apoyo, fuentes y datos por verificar; validación en `scripts/lib/revisar-respuestas-contenido.mjs`). Vista del presentador: botón «Respuestas (R)» y tecla R, en el lugar del panel de la parada actual, con «Ir a» la parada de apoyo (`src/presentador/respuestas.js`, `respuestas.css`; `itemsFuentes` y `elemento` exportados de `paneles.js`). Sección final de `respaldo/notas.md`; la huella del respaldo incluye `respuestas.json`.
  - Medición (11.c): panel de TAPE a la izquierda en P23 (`src/ui/tape.js`, `tape.css`; datos en `contenido/medicion.json`, archivo nuevo que valida `npm run validar`), con los diez elementos de la CAET, «economía circular y solidaria» resaltada con sus índices y la dimensión económica del paso 2, sin puntajes.
  - Teoría de cambio: reglas, derivación y preajustes en `contenido/condiciones.json` (V1 a V8; `derivacion`, `preajustes`, `panel`); motor puro (`src/reglas/motor.js`, también lo usa la validación); con la capa `teoria_cambio` encendida, `src/reglas/reglas.js` deriva de `condiciones` el escenario y las capas; panel de condiciones a la izquierda, en el lugar de la botonera (`src/ui/condiciones.js`): preajustes S0 a S3, diez interruptores, escenario derivado, efectos de las reglas cumplidas y aviso de la condición que falta. P19 lo trae; la tecla T lo abre en cualquier parada; `#c=C5,C7` guarda las condiciones; 10.a. Diagrama de la teoría de cambio en superposición a la derecha del panel (`src/ui/diagrama.js`; tecla D, botón «Diagrama» del panel, clave `diagrama` del estado): situación de partida, condiciones en dos grupos con su fuente, resultados intermedios, resultado final con soberanía alimentaria y supuestos H1 a H8 con su fuente, resaltados según el motor; la vista del presentador muestra las condiciones, de solo lectura; 10.b.a. Escena de los efectos: rótulo de detonantes, fincas como islas, corredor incompleto y actores por efecto (`src/actores/detonantes.js`, `lindero.js`, `corredor.js`, `marcadores.js`; datos en `actores.json`, `red.efectos`); fundido de las capas superpuestas (`src/escena/aparicion.js`, 0,8 s al aparecer y 0,5 s al ocultar; inmediato con `#captura=1`); `#diagrama=1`; respaldo con los preajustes y el diagrama de P19; 10.b.b.
  - Navegación: 26 paradas (42 estados), pasos con cámara opcional, botonera de siete escalas, modo libre (`src/navegacion/`; 3, 3.b y 7.a). Vista del presentador, respaldo en imágenes (46) y archivo único (`npm run presentar`, `respaldo`, `build:unico`; etapa 4).
- Contenido: 26 fichas, recetas de finca, EAP, lote, procesos y las ocho respuestas del banco en `borrador`; 14 localizadores y 18 datos por verificar (`verificacion/pendientes-de-fuente.md`). Las tres normas de `Normative` (Res. 331, Ley 2046 y Decreto 1406) quedan sin localizadores por verificar desde la 14.b.a; los once artículos de `Transition` que están en Drive, desde la 14.b.b.a (Magrini et al. 2019 y Padró et al. 2020 con año), y la Ley 2294, el Decreto 780 y el Acto Legislativo 01 de 2023, desde la 14.b.b.b.a. Quedan León-Sicard (2021), Gliessman y las fuentes que faltan en la carpeta (Cleves, Romero, Sánchez de Prager, REDMAC); cinco fuentes en `falta`. La validación avisa, sin bloquear, por los términos a evitar de `PLAN.md`, sección 6.3 (hoy, ninguno).
- Fuentes en la nube: carpeta «TC» de Google Drive (id `1ksyETkFQb1pTaylPqOXMm3lowFrFGWnt`): `Prueba Oral/Transition`, `Prueba Oral/Agroecologia_Grafo` (Gliessman et al. 2023 por capítulos) y `Prueba Oral/Normative`. Leer con el conector (el resultado queda guardado como archivo en el contenedor), convertir a texto en el directorio temporal y buscar con `rg`; en Gliessman, las líneas «NNN Título» marcan la página impresa. Desde el 2026-11-21 están también en `Prueba Oral/Transition` Mier y Terán et al. (2018) («Bringing agroecology to scale.md») y Giraldo y Rosset (2018) («Agroecology as a territory in dispute.md»). No están: los libros completos, Cleves-Leguízamo et al. (2017) y Sánchez de Prager (2018). En `Normative` están la Res. 331, la Ley 2046 y el Decreto 1406 (PDF) y, desde el 2026-12-09, en markdown: la Ley 2294 de 2023 (texto compilado con notas de vigencia), el Decreto 780 de 2024 (Función Pública), el comunicado 34 de la Corte Constitucional (Sentencia C-364 de 2026, APPA), dos proyectos de resolución del MADR que derogan APPA (Córdoba, en `pdf_v0.md`, y Tolima), el proyecto de ley 075 de 2026 sobre el uso del suelo rural y las leyes 160 de 1994 y 1152 de 2007 (estos cuatro, sin leer), y en PDF el Acto Legislativo 01 de 2023 (Función Pública). Textos ya convertidos en una sesión se pierden con el contenedor. La Res. 331 (11 MB) supera el límite de descarga del conector (10 MB): se lee como texto con `read_file_content` y se extrae con `jq -r .fileContent`; en el anexo, la línea «Página | N» cierra la página N (en el cuerpo, «Página N de 8»). La Ley 2046 y el Decreto 1406 se descargan en PDF y se convierten con `pdftotext`; se citan por artículo. Los artículos de `Transition` se descargan con `download_file_content` (el markdown queda en un archivo del contenedor) y no marcan páginas: se citan por sección.
- Archivo para revisar sin servidor: `vista-previa/escenario.html` (archivo único; se descarga de la rama en GitHub y se abre con doble clic). Desde el 2026-11-16 `npm run verificar` lo actualiza cuando la verificación termina correcta; entre la 7.c.a y la 10.a había quedado sin actualizar.
- Entorno en la nube: entorno personal «escenario-territorial» (red limitada). Verificación completa: unos 20 minutos, sin tarjeta gráfica (los cuadros por segundo no son representativos).
- Decisiones pendientes de Alejandro (acumuladas; la lista completa por etapa está en el registro):
  - Fichas P01 a P26 y ficha de sesión (D4): todas en borrador.
  - Bosque de referencia 4,2 % en pantalla frente a 4,3 % en `GUION.md` (sección 8, P07); posición de F3 en `GUION.md` (sección 2).
  - Regla de «siete rótulos simultáneos» (`PLAN.md`, sección 4): P07 muestra nueve y P03 ocho; reducir o ajustar la regla.
  - Composición del policultivo, finca del lote sin casa ni familia, valores ilustrativos de la EAP.
  - Suavizado de la 7.c.a: relación de píxeles máxima de 1,5 (antes 2) y MSAA ×2 en pantallas densas. Ampliada, la imagen queda algo más suave; confirmar en el MacBook Air o volver a 2 (`RELACION_PIXELES_MAX` en `src/escena/escena.js`). En la calidad media del día (13.b) el dibujo va a ×1; la relación de 1,5 rige solo en la alta.
  - Calidad media de la 7.c.b, elegida en la 13.b para el día de la prueba (Alejandro: «se ve muy bien» en el receptor): con la mitad del radio de la caña cercana, en la vista de finca (P06) los lotes de caña se ven como bloques rayados, sin matas; queda por confirmar ese reparto o pedir otro (por ejemplo, radio completo y la mitad del cupo). Umbral de la detección: 30 cuadros por segundo y un solo nivel de bajada, sin cambio tras la 13.b.
  - Flujos de la 8.a (`contenido/procesos.json`): las dos clases de escorrentía por cobertura (con cobertura arbórea y sin ella), las ocho familias custodias y sus once enlaces (posiciones propuestas), los ocho orígenes propuestos de los arcos de nutrientes y el retorno solo en S3. Cámara de P10: a 3.100 unidades la maqueta ocupa un tercio de la pantalla y los arcos se ven pequeños; valorar acercarla en `contenido/paradas.json`.
  - Radios, ladera y síntesis de la 8.b: radios ilustrativos de 70 y 125 unidades de escena y bosque seco como única cobertura de hábitat (`contenido/procesos.json`, `radios`); P08 en dos pasos; prácticas por uso del lote en F3 (curvas a nivel y barreras vivas en café y plátano, terrazas en la huerta); leyenda de coberturas oculta en P12 y en el paso de ladera; título «Procesos y escala mínima» del panel. Dos datos por verificar: rangos de forrajeo y anidación de los polinizadores (P08) y mención del nitrógeno y el fósforo en la brecha metabólica (P10).
  - Red de la 9.a (`contenido/actores.json`, `red`): doce familias productoras de posición propuesta y F3, 23 enlaces de comercio (13 de familia a mercado y 10 entre mercados) y 9 de garantía (7 entre familias y 2 con la universidad); un solo tipo «comercio» para los enlaces entre mercados y los de familia a mercado; límites municipales como una celda por cabecera; capa nueva `limites_administrativos` en P18, P19 y P20 y capa `mercados` en P20; leyenda de coberturas oculta en P20; rótulos «Universidad · Aliado externo» y «Cabeceras del sur · Se suman a la red»; enlaces quietos (sin partículas en movimiento).
  - Actores de la 9.b (`contenido/actores.json`): categoría de cada actor (familia productora, organización comunitaria, institución pública, aliado externo, actor del régimen, consumidores) y posición de los marcadores de la ciudad y de la ONG; extensión del resguardo y del consejo comunitario (radio 90, figuras genéricas); pares de los enlaces de conocimiento (6), semillas (6), gobernanza (9), proximidad (8) y compras públicas (4); rótulos de P13 (seis, sin la alcaldía) y de P21; P21 en dos pasos y su cámara acercada a la ciudad (distancia 1.050, elevación 46); MADR y ADR sin marcador. En `GUION.md` (sección 2, alcaldía) la cita «línea 1.10 y lineamiento 2» no corresponde al papel descrito: ver la entrada de la 9.b.
  - Teoría de cambio de la 10.a: aprobados por Alejandro el 2026-11-16 la regla V8, los preajustes, los rótulos cortos, la cámara de P19, S3 con sus seis capas en P19 y los desvíos del plan (detalle en la entrada «Aprobaciones de la 10.a y vista previa»). V8 y los preajustes quedaron en `GUION.md`, sección 6.5, el 2026-11-22.
  - Diagrama de la 10.b.a (`contenido/condiciones.json`, todo en `borrador`): textos del bloque `diagrama`, vínculos de los supuestos (H8 con el resultado final, H1 con la regla V8; H6 y H7 sin vínculo), criterio del resultado final (S3 y las cinco intermedias), superposición opaca que tapa la maqueta y tecla D. Página de Giraldo y Rosset (2018) para H8: `GUION.md` cita la p. 14 y el archivo no marca páginas; en pantalla va la sección.
  - Escena de la 10.b.b (`contenido/actores.json`, `red.efectos`, y `derivacion` de `condiciones.json`, en `borrador`): rótulo único de detonantes sobre la cabecera CAB3, elevado para no encimarse en S3 («Crisis», «Discurso movilizador» o «Crisis y discurso movilizador»; nota «Detonante sin cambio del paisaje»); islas F1, F2 y F3 sin el predio cañero; corredor incompleto F1, F2 y F3 con un hueco del 35 % en cada tramo; actores por efecto (escuelas con C4; familias de ladera con C5; universidad y ONG con C6; acueducto, cabildo y consejo comunitario con C10); `corredor` con los conectores externos de la EAP; efectos solo del panel (`fincas_diversificadas`, `politica_activa`); rótulo «Mercado agroecológico · Sin vínculos con los demás» movido debajo de su cabecera (P18 y P19) para no tapar la finca faro; duración del fundido (0,8 s y 0,5 s), por probar en el MacBook Air.
  - M3 de la 11.a (`contenido/escenarios.json`, `procesos.json` y `paradas.json`, en `borrador`): rótulos y resaltados de cada lente; polígono propuesto del territorio delimitado en ②; quinto paso «Contraste» en P14 (45 imágenes en el respaldo); traducción propia de la cita de Magrini et al., completada hasta «…del modelo social que sostiene nuestra agricultura y alimentación»; coberturas ilustrativas de 1957 y del resto de 1986; color y forma de los cultivos anuales; destinos y rótulos de los flujos de conocimiento; rótulo «Caña orgánica · La geometría de la matriz permanece», solo en S1. En pantalla, la caña de hoy (S0, 86 % del plano) supera el 74 % de 2018 de la cuenca baja del Amaime (Calle et al. 2022, §11.2): las proporciones de los escenarios son ilustrativas.
  - Red de la 11.b (`contenido/actores.json`, `territorio.json`, `paradas.json` y `escenarios.json`, en `borrador`): forma y ancla del rótulo de la zona de reserva campesina (elipse en la caja de `GUION.md`, sección 2; rótulo al norte, fuera de F3); textos de los rótulos; disposición de los cinco mecanismos y los seis proveedores del ingenio; cámara de P15 sobre el ingenio (distancia 1.150, elevación 58); organización entre F2 y F3 con sus cinco enlaces (F2, F3 y FA1 entregan; vende en CAB4 y a los colegios) y cámara propia del segundo paso de P21 (sobre F4, distancia 1.500); fichas de P13, P15 y P21; rótulo «Territorios campesinos y étnicos» de la lente ④ movido entre la zona de reserva campesina y el resguardo.
  - Medición y cierre de la 11.c (`contenido/medicion.json`, bloque `escenas` de `actores.json` y `paradas.json`, en `borrador`): nombres de los diez elementos en traducción propia y textos del panel de TAPE; finca evaluada (F2) y su rótulo; rótulos del registro de iniciativas y su posición (el total nacional sobre la sierra); P25 en dos pasos, con las figuras territoriales en el primero (sin el polígono de la red, que encimaba rótulos) y el IPPTA sobre F2 en el segundo; fichas de P23 a P25.
  - Etapa 12 (`paradas.json`, en `borrador`): P01 titulada «Ficha y secuencia de la sesión», con la secuencia de momentos en la ficha y la ficha de sesión en el panel; pregunta fuera de las fichas de P02, P19 y P26 (va en el rótulo superior); secuencia sugerida de la actividad (C3, C7, C5, C4, C6, C1, C2, C9, C10, C8); «Política Pública de Agroecología (Res. 331 de 2024)» en lugar de «Política 0331» y «Dos páginas y defensa oral de cinco minutos» en la tarea; fichas de P01, P02, P19 y P26 y notas de P19 (respuesta esperada y demostración); cámaras de P01 (3.300) y P26 (3.100) más lejanas; textos de las alertas del cronómetro (aviso a 30 s de la meta).
  - Publicación en GitHub Pages (opción O4): repositorio público o no, y antes o después de la prueba.
  - Capturas versionadas: el repositorio pesa 159 MB porque cada etapa guarda capturas nuevas; decidir si `verificacion/capturas/` y `respaldo/capturas/` salen del control de versiones.
  - Ensayo cronometrado M0 a M6 de 36 a 40 minutos con la vista del presentador (criterio de la etapa 12), aún sin hacer.
  - Localizadores de la 14.b.a (detalle en su entrada): H4 se apoya en los arts. 1 y 7, literal a, de la Ley 2046 (la ley une la demanda pública de alimentos con la producción local; «efecto territorial» es lectura de la clase); MADR y ADR, en el art. 1 de la Res. 331 y en la definición del IPPTA del anexo (pp. 40 y 41, «MADR, ADR, FAO, 2024»); la escala de región, en el lineamiento 3 de la Res. 331, el art. 7 de la Ley 2046 y los arts. 2.14.23.3 y 2.14.23.16 del Decreto 1406.
  - Localizadores de la 14.b.b.a (detalle en su entrada): fig. 1 de Wezel et al. (2016) para los tres dominios (S3 y resultado final; el texto la cita, el archivo no la reproduce); títulos de sección abreviados en el diagrama de P19 (H3 y H7); C10 con López-García et al. (2025), que sostiene la gobernanza territorial multiactor y el acceso a la tierra, sin nombrar el agua ni las semillas; L1 con Lamine et al. (2023, §6: PAT y arenas; el régimen y los nichos vienen de Magrini); años de Magrini (2019) y Padró (2020) tomados del editor; año por actualizar en `GUION.md`, sección 11.
  - Banco de respuestas de la 14.a (`contenido/respuestas.json`, en `borrador`): redacción de las ocho respuestas y de su apoyo; R2 responde por la finca faro como caso de excelencia predial y no la llama «hacienda» (Calle et al. 2022 no se cotejó para ese término; el libro no está en Drive); R4 caracteriza la bioeconomía con Magrini et al. (régimen de la bioeconomía basada en el conocimiento) y presenta una bioeconomía de la caña dentro de la matriz como S1 (argumento de la clase); R6 deja las APPA sin número de artículo hasta tener la Ley 2294 de 2023; paradas de apoyo P19, P17, P19, P17, P13, P13, P23 y P21.
  - Normas de la 14.b.b.b.a (detalle en su entrada): Sentencia C-364 de 2026 en el apoyo de R6, sin cambio de la respuesta (ya tiene 60 palabras); H8 conserva su fuente en el diagrama (Res. 331, anexo, p. 29) y cita el Acto Legislativo en la nota; actualizar en `GUION.md` la precaución 4 y la sección 11 (`ley2294`, `al012023`).
- Decisiones D1 a D7 (`GUION.md`, sección 12): resueltas; D7 se registra al recibir la notificación.
- Ideas a futuro registradas en `PLAN.md` (etapas opcionales): O4, versión para docencia en la web; O6, juego de encargos para estudiantes.
- Bloqueos: la 14.b.b.b.b, a la espera del MacBook Air y del ensayo de Alejandro; el cierre de las demás fuentes, a la espera de los textos que faltan en Drive.

## Prompt de sesión

Pegar al abrir Claude Code dentro de `Escenario_Territorial/` (sesión local):

```
Sesión nueva. Sigue el protocolo de CLAUDE.md con la etapa indicada en BITACORA.md.
```

En una sesión en la nube, el contenedor se pierde al cerrar; pedir también el push:

```
Sesión nueva. Sigue el protocolo de CLAUDE.md con la etapa indicada en BITACORA.md. Al terminar, haz commit y push.
```

Sin pausa para aprobar el plan, añadir «Modo continuo.» después de «Sesión nueva.». Para la 14.b.b.b.b con el MacBook Air: «Sesión nueva. Tengo el MacBook Air con la rama clonada. Sigue el protocolo de CLAUDE.md con la etapa 14.b.b.b.b como prueba guiada. Al terminar, haz commit y push.»

## Registro

### 2026-11-01 · Plan inicial

- Etapa: preparación, sin código.
- Hecho: `CLAUDE.md`, `PLAN.md`, `GUION.md` y esta bitácora, a partir de los dos resúmenes de la prueba oral y de la revisión de la carpeta `TC`.
- Decisiones: Three.js con Vite y GSAP; maqueta estilizada en bloque recortado; territorio esquemático inspirado en la cuenca del río Amaime y el norte del Cauca (pendiente de confirmación, D1).
- Hallazgos de la revisión que modifican el guion:
  - Calle et al. (2022, §11.7) documentan más de 20.000 ha de caña convertidas a producción orgánica en el Valle y más del 20 % de la caña de la cuenca baja del Amaime en manejo orgánico. La lectura de El Hatico como isla se matiza: escalamiento vertical y sustitución de insumos dentro de la matriz (escenario S1).
  - Zollet (2022, §4), en la carpeta, sintetiza los factores de Mier y Terán et al. (2018). Sostiene las condiciones C1 a C8 mientras falte el artículo original.
  - Wezel et al. (2020, tabla 1) asignan escala de aplicación a los 13 principios (parcela, finca, sistema alimentario). Se usa en la botonera de escalas.
- Pendiente: respuestas D1 a D7.
- Siguiente: Etapa 0.

### 2026-11-04 · Ajustes previos a la etapa 0

- Etapa: preparación, sin código. Primera sesión en la nube.
- Decisiones: Alejandro aceptó las opciones recomendadas de D1 a D7 (`GUION.md`, sección 12):
  - D1: territorio esquemático inspirado en la cuenca del río Amaime y el norte del Cauca; relieve real como etapa opcional O1.
  - D2: nombres reales en pantalla (El Hatico, REDMAC, MercUN, Ayacucho) como referencias rotuladas «esquema sin escala».
  - D3: territorios étnicos con figuras genéricas hasta contar con fuente.
  - D4: curso hipotético y resultado de aprendizaje de la ficha de sesión, redactados con Alejandro en la etapa 1.
  - D5: maqueta estilizada en bloque recortado.
  - D6: 26 paradas; las saltables se recortan si el ensayo excede 36 minutos.
  - D7: fecha y plataforma de la prueba, registradas en esta bitácora al recibir la notificación.
- Hecho:
  - `PLAN.md`, sección 3.4: la botonera de escalas es la interfaz principal y está siempre visible; un clic en una finca o un mercado acerca la cámara; las paradas son el guion de clase que el presentador recorre con las flechas; nada avanza solo. Ajustes de coherencia en las etapas 3 y 6.
  - `PLAN.md`: etapa opcional O5, modo exploración.
  - `PLAN.md`, etapa 1: en la nube se trabaja solo con `GUION.md` y los localizadores faltantes quedan en `verificar`.
  - `PLAN.md`, etapas 0 y 4: al cerrar, copia del archivo único en `vista-previa/escenario.html`.
  - `CLAUDE.md`: «modo continuo» omite la espera de aprobación del paso 5; uso del Chromium y el Playwright del entorno cuando existen.
- Siguiente: Etapa 0.

### 2026-11-04 · Etapa 0. Entorno y repositorio

- Modo continuo: propuesta sin espera de aprobación. Sesión en la nube (Linux, Node 22).
- Hecho:
  - `package.json` con versiones exactas: three 0.186.1, gsap 3.15.1, simplex-noise 4.0.3; desarrollo: vite 8.3.5, vite-plugin-singlefile 2.3.4, lil-gui 0.21.0, playwright 1.63.0. `package-lock.json` versionado.
  - `vite.config.js` con dos modos: `dist/` y archivo único en `dist-unico/` (modo `unico`).
  - `index.html`, `src/main.js`, `src/estilos.css`, `src/escena/escena.js` (renderizador, cámara, luz hemisférica y una direccional con sombra, OrbitControls, relación de píxeles máxima 2) y `src/escena/maqueta.js` (bloque de 1200 × 900 × 90 sobre mesa con sombra; exporta `MEDIDAS`).
  - Evento `escenario:listo` y atributo `data-listo` en `<html>` tras cargar tipografías y dibujar el primer cuadro. `window.escenario.estadisticas()` da llamadas de dibujo y triángulos.
  - Tipografías IBM Plex Sans (400, 500, 600) y Fraunces (400, 600), subconjunto latino, con licencias OFL en `src/fuentes/`.
  - `contenido/` con los siete JSON vacíos y válidos (`version` y colección vacía).
  - `scripts/verificar.mjs` y `scripts/lib/revisar-pagina.mjs`: compila los dos modos, revisa la vista en el servidor de vista previa (captura `inicio.png`, cuadros por segundo, llamadas de dibujo, tipografías) y el archivo único por `file://` con toda solicitud http bloqueada (captura `unico.png`); lee `contenido/`; escribe `verificacion/informe.md`.
  - `scripts/vista-previa.mjs` y script `vista-previa`: copia el archivo único en `vista-previa/escenario.html`.
- Decisiones:
  - Playwright 1.63.0 fijado para coincidir con el Chromium del entorno de la nube (revisión 1243); no se instaló navegador. En el MacBook: `npx playwright install chromium` una vez.
  - Tipografías en `src/fuentes/` y no en `public/fuentes/`, para que Vite las incruste en el archivo único. `PLAN.md` actualizado.
  - three 0.186.1 en lugar de 0.187.0 (publicada cinco días antes de la sesión).
  - `verificacion/` (informe y capturas) se versiona, según la sección 3.2. Si el repositorio crece con las 26 capturas, se puede pasar `verificacion/capturas/` a `.gitignore`.
  - La compilación es determinista: dos compilaciones seguidas dan el mismo archivo único (misma suma MD5).
- Criterios de aceptación: cumplidos.
  - `npm run dev` muestra la escena mínima; la órbita con el ratón cambia la vista (prueba con Playwright).
  - `npm run build` y `npm run build:unico` sin errores.
  - Archivo único (682 kB) abierto por `file://` sin servidor y con la red bloqueada: carga, cero errores, cero solicitudes externas, tipografías cargadas.
  - `npm run verificar` correcto; `vista-previa/escenario.html` actualizado.
- Verificación: correcto. Cero errores de consola, cero solicitudes externas en las dos vistas. 13 llamadas de dibujo. 13,5 cuadros por segundo con SwiftShader (render por software del contenedor); cifra de referencia, la medición válida es la del MacBook Air (etapas 2 y 13). Avisos no bloqueantes: «GPU stall due to ReadPixels», propios de la captura.
- Pendientes:
  - Comprobar en el MacBook Air el doble clic sobre `vista-previa/escenario.html` y los cuadros por segundo con GPU.
  - Sin `src/estado.js` todavía (etapa 3); los módulos actuales no se suscriben a nada.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 1. Modelo de contenido.

### 2026-11-04 · Etapa 1. Modelo de contenido

- Modo continuo: propuesta sin espera de aprobación. Sesión en la nube sin acceso a las fuentes; solo `GUION.md`.
- Hecho:
  - `fuentes.json`: las 31 claves de `GUION.md` (sección 11) con referencia, cita corta, archivo, estado y nota.
  - `territorio.json`: 32 entidades con ancla (zonas, ríos, límite, fincas F1 a F4, siete cabeceras con mercado y dos del sur para S2, lote, corte de suelo, vista general), datos del plano del valle y catálogo de 34 capas.
  - `escalas.json`: siete escalas con vista tipo provisional, principios de Wezel et al. (2020), procesos y escala mínima (sección 4), frentes de Duarte et al. (2025).
  - `paradas.json`: momentos M0 a M6 con meta, ficha de sesión y 26 paradas con cámara, estado, ficha, notas y fuentes. P03, P14 y P16 llevan pasos (niveles de organización, lentes, años).
  - `escenarios.json`: S0 a S3, capa histórica (1957, 1986, hoy), lentes L1 a L4 y contraste Magrini y Giraldo y Rosset (estado `verificar`).
  - `condiciones.json`: C1 a C10 con efectos, dependencias y mensaje si falta; reglas visuales V1 a V7 (sección 6.5); supuestos H1 a H7; resultados R1 a R5 y final.
  - `actores.json`: 18 actores con escalas de la botonera y anclas.
  - `scripts/validar-contenido.mjs` con `scripts/lib/contenido.mjs`, `revisar-textos.mjs` y `revisar-referencias.mjs`; script `validar`. Revisa campos obligatorios, ids, referencias cruzadas, coordenadas, 60 palabras por ficha, minutos por momento, títulos sin dos puntos, términos vetados y «APPA» junto a «1406». Las construcciones de contraste dan aviso sin bloquear. Genera `verificacion/pendientes-de-fuente.md`.
  - `npm run verificar` valida el contenido, regenera los pendientes y falla con errores de contenido.
- Decisiones:
  - Referencias `clave:localizador`; sin localizador en el guion, `clave:verificar`. Un campo `verificar` en cualquier objeto anota dudas de dato.
  - Dependencias de condiciones y reglas visuales como expresión `{todas, alguna, ninguna}`. `PLAN.md`, sección 3.3, actualizado.
  - Escala «matriz» del guion asignada al botón `vereda` (escala 4, «Matriz y vereda»). P25 («territorio y finca») usa la escala `territorio`. P16 («capa histórica») y P19 («actividad») usan S0 con año o modo.
  - Títulos ajustados a sintagma nominal: P22 «Índice EAP de tres fincas tipo»; P24 «Soberanía de los datos» (antes «Quién mide»).
  - P04 y P05 sobre F3 (finca diversificada); P22 compara F1, F2 y F3.
  - El mercado de la ciudad intermedia queda fuera de las siete cabeceras. Posiciones de cabeceras, relictos y lote marcadas como `propuesta`.
  - Ubicación de lentes, capa histórica, procesos y principios: `escenarios.json` y `escalas.json`, sin archivos nuevos.
- Inviable o por resolver con Alejandro:
  - D4: curso hipotético («Agroecología y territorio») y prerrequisitos redactados sin Alejandro.
  - Vínculos de R1 a R5 con condiciones y supuestos inferidos de las reglas visuales; dependencias de C1, C2 y C10 sin base explícita en el guion.
  - Nombres de los 13 principios de Wezel et al. (2020) escritos de memoria; estado `verificar`.
  - Ancla del corte de suelo: `PLAN.md` (etapa 7) pide un lote de policultivo de ladera junto a caña; P07 cita la caña agroecológica de F1. Se resuelve en la etapa 7.
  - P06: los usos de F1 suman 287 ha de 288 ha.
- Pendientes de fuente (resumen de `verificacion/pendientes-de-fuente.md`):
  - 11 fuentes en falta o por verificar: REDMAC, Romero et al., Sánchez de Prager, Mier y Terán, Giraldo y Rosset, Anderson, León-Sicard 2015, Ley 2294, Acto Legislativo 01 de 2023; año de Magrini et al. y de Padró et al.
  - 68 referencias sin localizador en 23 fuentes. Las de más peso: Res. 331 (cifras de P02 y S0, cita de P24), Magrini et al. (cinco mecanismos de P15, cita de P14), REDMAC (P18, P20), Ley 2046 (artículo del 30 %, P21), Calle et al. (materia orgánica, P07), Cleves-Leguízamo et al. (criterios EAP, P05).
  - 20 datos por verificar, entre ellos la frontera según Gliessman (p. 37), los diez criterios de la EAP, «de 2 % a 4 %» como cambio o intervalo, la cobertura de 1957 y las cifras de REDMAC.
- Criterios de aceptación: cumplidos.
  - `npm run validar` sin errores; 26 paradas y 40 minutos (M0 3, M1 6, M2 7, M3 8, M4 8, M5 5, M6 3); saltables P12, P15 y P23.
  - Cada parada tiene al menos una fuente con localizador o con `verificar`.
  - Pendientes generados y resumidos aquí.
  - `GUION.md` sin cambios.
- Verificación: correcto. Cero errores de consola y cero solicitudes externas en las dos vistas; 13 llamadas de dibujo; 13,7 cuadros por segundo con SwiftShader (referencia). El validador se probó con una copia del contenido con fallas introducidas: detectó los 20 errores y los 2 avisos esperados, sin falso positivo con el número QUIPU que contiene «1406».
- Pendientes:
  - Revisión de Alejandro de fichas y notas (estado `borrador`) y de la ficha de sesión.
  - Sesión local para cerrar `pendientes-de-fuente.md`.
  - La interfaz aún no lee `contenido/` (etapa 3).
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 2. Terreno de la cuenca.

### 2026-11-04 · Etapa 2. Terreno de la cuenca

- Modo continuo: propuesta sin espera de aprobación. Sesión en la nube, sin fuentes.
- Hecho:
  - `src/terreno/`: `plano.js` (coordenadas, rejilla, zonas leídas de `territorio.json`), `rios.js` (trazos), `hidrografia.js` (muestreo, confluencias, distancias, lechos, nivel del agua), `relieve.js` (perfil por zonas, ruido con semilla, valles y cauces tallados), `colores.js`, `malla.js` (superficie facetada y agua), `bloque.js` (caras con estratos), `limite.js`, `anclas.js` y `terreno.js` (orquesta y exporta `altura(x, z)`, `superficie(x, z)` y `ancla(id)`).
  - `src/util/azar.js` (mulberry32, ruido simplex con semilla, huella FNV) y `src/util/interpolar.js` (interpolación monótona); `src/parametros.js` (lee `#ex=` y `#anclas=1`).
  - Relieve: rejilla de 401 × 301 vértices (paso 3). Perfil monótono con altitudes ilustrativas en los límites de zona (valle 950 a 1.010 m, páramo hasta 3.650 m; solo para dibujar, nada en pantalla). Filos alargados de oriente a occidente en la cordillera, abanico aluvial en el piedemonte, ondulación leve del plano.
  - Red hídrica: río Cauca al occidente (corre al norte), río tributario desde el páramo con meandros en el plano, tres quebradas que confluyen con el tributario en la ladera y una quebrada al sur del límite que desemboca en el Cauca. Lecho siempre descendente; valles por descenso del relieve; cauce de fondo plano con orillas en talud; lámina de agua azul.
  - Bloque recortado: cuatro caras con agua, horizontes A, B y C, depósito aluvial que pasa a roca alterada bajo la cordillera, lente de gravas bajo el plano y roca de base. La caja de la etapa 0 se retiró de `maqueta.js`, que conserva medidas y mesa.
  - Color por zona (límite irregular), pendiente (roca en lo escarpado), altitud (cumbres claras) y orillas.
  - Límite departamental: línea discontinua gris (Line2) sobre el terreno en z = 0,65.
  - Anclas: las 32 entidades con posición; los ríos se anclan sobre su cauce. Tecla A: conos de marcador (una llamada de dibujo).
  - `escena.js`: `mirar(objetivo, vista)` para colocar la cámara respecto de un ancla; vista general desde el suroccidente (azimut −30).
  - Verificación: `scripts/lib/revisar-terreno.mjs`. Capturas `general`, `ladera`, `plano` y `anclas`; rayo vertical por ancla contra la malla visible; segunda carga con huella y captura comparadas; huella del archivo único. Sección «Terreno» en el informe; cualquier diferencia es falla.
- Decisiones:
  - Vista general desde el suroccidente: con azimut 35 (sureste) la ladera, orientada al occidente, queda de espaldas a la cámara.
  - Cauce tallado de 9,6 unidades como mínimo (lámina de 8,6): con cauces más angostos la rejilla no los resuelve y el agua se corta. Las quebradas se ven casi tan anchas como el tributario aguas arriba.
  - Tecla A provisional: `anclas.js` escucha el teclado hasta que exista `src/estado.js`.
  - Quebrada meridional sin entidad en `territorio.json`: dato de dibujo, sin rótulo ni ancla.
  - Sombras del terreno conservadas: retirarlas apenas cambia el rendimiento con SwiftShader (2,8 a 3,0 cuadros por segundo).
- Criterios de aceptación:
  - Cumplido: en la captura aérea (`general.png`) se distinguen cordillera, ladera, valle y ríos.
  - Cumplido: escena idéntica en dos cargas (misma huella y captura idéntica byte a byte); el archivo único da la misma huella.
  - Pendiente: 50 cuadros por segundo en la vista general. No verificable en la nube: SwiftShader da 2,5 y está limitado por geometría (517 mil triángulos por cuadro con la pasada de sombras; 16 veces menos píxeles solo suben a 4). Se mide en el MacBook Air.
  - Cumplido: anclas sobre la superficie, 32 de 32, desvío máximo 0,0003 unidades; la tecla A muestra los marcadores (`anclas.png`).
  - Cumplido: capturas de vista general, ladera y plano.
- Verificación: correcto. Cero errores de consola y cero solicitudes externas en las dos vistas; 7 llamadas de dibujo; carga en 3,4 a 3,7 s con SwiftShader; archivo único de 742 kB.
- Pendientes:
  - Etapa 3: los azimuts de `paradas.json` (35) miran la ladera de espaldas; usar azimuts negativos (−30 en la vista general).
  - MacBook Air: medir cuadros por segundo en la vista general. Si no llega a 50: rejilla de paso 4 (los cauces mínimos pasan a 12,8) o sombras del terreno solo fuera del modo liviano.
  - Relieve y colores provisionales hasta las coberturas de la etapa 5; el plano se ve liso y claro sin la matriz de caña.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 3. Navegación por paradas y escalas.

### 2026-11-04 · Etapa 3. Navegación por paradas y escalas

- Modo continuo: propuesta sin espera de aprobación. Sesión en la nube, sin fuentes.
- Hecho:
  - `src/estado.js`: almacén único con `obtener`, `cambiar` y `suscribir` por claves; los cambios pedidos durante una notificación esperan su turno; un suscriptor que falla se registra y no detiene a los demás. Campos: parada, paso, escala, foco, camara, escenario, condiciones, lente, anio, capas, modo, interfaz, liviano, anclas, aviso.
  - `src/navegacion/`: `recorrido.js` (`irA`, siguiente y anterior con pasos, saltos por momento, modo libre), `camara.js` (vuelo con GSAP relativo al ancla, tecla C), `foco.js` (botonera y clic), `teclado.js`, `hash.js`, `seleccion.js` y `pruebas.js` (funciones para la verificación).
  - `src/ui/`: botonera de siete escalas (región arriba, suelo abajo; un punto marca la escala propia de la parada), ficha (título, pasos, texto, fuente abreviada, etiqueta «borrador»), indicador de momento (barra M0 a M6 con ancho según la meta, parada N de 26, modo), rótulo «Esquema sin escala» y aviso de la tecla C. Estilos en `src/ui/interfaz.css`.
  - `escena.js`: `colocar`, controles de órbita solo en modo libre, modo liviano (sin sombras, relación de píxeles 1) y desplazamiento de la vista. `anclas.js` reacciona a `anclas` del estado; se retiró el oyente provisional de la tecla A.
  - `contenido/paradas.json`: azimut −30 en todas las cámaras (P05 −55, P09 −65); vista general a 2.500 (antes 2.300); P10 en la vista general a 3.100 y P15 sobre el plano a 1.700, porque con la ciudad y el ingenio como centro la maqueta quedaba bajo la ficha.
  - `contenido/escalas.json`: vista tipo con ancla por defecto; territorio a 2.500 y región a 3.100; bloque `seleccion` (finca a escala finca, asentamiento a escala vereda, vuelo de 2 s).
  - Validador: rangos de cámara (elevación 5 a 85, azimut −180 a 180, duración 1,5 a 3 s), ancla de la vista tipo y escalas de `seleccion`.
  - Verificación (`revisar-paradas.mjs`, `revisar-legibilidad.mjs`, `informe-recorrido.mjs`): 26 paradas por hash con captura JPEG en `verificacion/capturas/paradas/`, comparación de ficha, fuente, cámara y escala; flechas por los 34 estados con pasos en ambos sentidos; teclas 0 a 6, O, H, V y C; botonera y clic en una finca; duración real de dos vuelos; muestreo de las 25 trayectorias; hash directo `#p=P14&paso=2`; fichas a 1280×720 (`ficha-1280.png`). Segundos transcurridos por fase en la consola.
- Decisiones:
  - Pasos: al llegar a una parada se muestra el primero; al retroceder desde la parada siguiente se llega al último. Un paso cambia el estado visual y conserva cámara y modo; una parada nueva toma el modo de la parada (sale del modo libre).
  - Botonera: distancia y elevación de la vista tipo, azimut actual, desde el punto de interés; si el punto es la vista general, el ancla por defecto de la escala (suelo: corte de suelo; planta: lote; finca y vereda: F1; cuenca: río tributario; territorio y región: vista general). La otra vez O devuelve escala y cámara de la parada.
  - Clic en fincas y mercados por proyección de las anclas en pantalla (radio de 3,5 % del alto), sin geometría hasta las etapas 6 y 9. CAB8 y CAB9 responden solo en S2 y S3. Cursor de mano al pasar por encima.
  - Modo libre con órbita y zoom, sin desplazamiento lateral: el objetivo queda en el ancla y la tecla C da un bloque exacto. Distancia mínima de 40 (el suelo se ve a 70).
  - Teclas C y A activas en cualquier modo. C copia al portapapeles (si el navegador lo permite) y muestra el bloque 8 s. El valor `autor` de `modo` queda reservado para lil-gui.
  - Av Pág y Re Pág equivalen a las flechas (presentadores inalámbricos). Sin repetición por tecla sostenida.
  - Vuelo: interpolación esférica alrededor de un objetivo que se desplaza, distancia en escala logarítmica, alejamiento a mitad de vuelo proporcional al desplazamiento horizontal, curva `power2.inOut`; la cámara no baja de max(6, 8 % de la distancia) sobre la superficie. El reloj de GSAP se pone al día al iniciar el vuelo y sin suavizado de retrasos, para que la duración se respete.
  - Tamaño de interfaz: 1 rem = min(alto/45, ancho/80), es decir 24 px a 1920×1080 y 16 px a 1280×720. Todo texto en pantalla mide 1 rem o más, salvo la etiqueta «borrador» y el aviso de la tecla C. Con la interfaz visible, la vista se corre 8 rem a la izquierda para centrar el objetivo entre la botonera y la ficha.
  - Fuente abreviada: forma corta de `fuentes.json` con sus localizadores; con localizador `verificar` o fuente en `falta`/`verificar`, subrayado punteado y nota emergente.
  - Capturas de paradas en JPEG de calidad 60 (unos 85 kB cada una, 2,2 MB en total). Durante el recorrido de la verificación el ciclo de dibujo se pausa y se dibuja un cuadro por captura: con SwiftShader cada interacción tardaba 0,7 s y cada captura 2,8 s (6 min 17 s en total; ahora 1 min 25 s).
- Criterios de aceptación: cumplidos.
  - Recorre las 26 paradas sin errores: 26 de 26 cargan por hash, con ficha, fuente, cámara y escala correctas; cero errores de consola.
  - Transiciones de 1,5 a 3 s sin saltos: 2,5 s declarados entre paradas (medidos 2,75 s con SwiftShader, el vuelo termina en el primer cuadro tras su duración) y 2 s en la botonera (medidos 2,4 s). Trayectorias continuas: razón máxima de 2,1 entre el paso mayor y el paso medio (2 es la aceleración suave pura), extremos exactos. La fluidez a 60 cuadros por segundo se comprueba en el MacBook Air.
  - Fichas legibles a 1280×720: 26 de 26 sin desborde, dentro de la ventana y sin superposición; letra de 16 px; la ficha más alta (P14) ocupa 488 de 720 px.
  - Cada ficha muestra su fuente: 26 de 26.
  - La tecla C produce `"camara": { "ancla": "F2", "distancia": 640, "azimut": -47, "elevacion": 33, "duracion": 2.5 }`, válido para `paradas.json`; aplicado de nuevo, desvío 0.
- Verificación: correcto. Cero errores de consola y cero solicitudes externas en las cinco cargas y en el archivo único; 7 llamadas de dibujo; 2,8 cuadros por segundo con SwiftShader (referencia); archivo único de 864 kB.
- Pendientes:
  - Revisión de Alejandro: la fuente `resumenes` (síntesis propia de la estrategia) aparece en pantalla como «Resúmenes de estrategia» en P01, P12, P13, P14, P20 y P26; conviene sustituirla por la fuente primaria antes de la prueba.
  - P17 y P21 centran la cámara en F1 y en la ciudad; la cordillera queda en parte bajo la ficha. Revisar el encuadre cuando existan las capas (etapas 5 a 9).
  - MacBook Air: fluidez de los vuelos, presentador inalámbrico (Av Pág y Re Pág), copia de la tecla C al portapapeles por `file://` y cuadros por segundo de la vista general (pendiente de la etapa 2).
  - lil-gui en modo autor: sin implementar (fuera del alcance de la etapa).
  - El estado ya publica escenario, capas, lente, año y condiciones; ningún módulo visual los consume todavía (etapas 5 a 11).
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 4. Vista del presentador y respaldo.

### 2026-11-04 · Etapa 4. Vista del presentador y respaldo

- Modo continuo: propuesta sin espera de aprobación. Sesión en la nube, sin fuentes.
- Hecho:
  - `presentador.html` y `src/presentador/`: `canal.js` (BroadcastChannel y protocolo), `sincronia.js` (lado principal: publica parada, paso, escala, modo, interfaz y liviano; ejecuta órdenes con las mismas funciones del teclado), `presentador.js` (montaje, conexión, teclado), `paneles.js` (parada actual con pasos, notas, ficha y fuentes completas; siguiente; controles; índice por momento) y `cronometro.js` (modelo y vista). Estilos en `presentador.css` y `paneles.css`.
  - `src/tipografias.css`: tipografías y paleta compartidas por las dos vistas (salen de `estilos.css` e `interfaz.css` sin cambio visual). `src/util/fuentes.js`: abreviatura de fuentes como función pura, usada por la ficha, el presentador y el script de notas.
  - `vite.config.js`: dos entradas en la compilación normal; el archivo único conserva solo la vista principal.
  - `scripts/presentar.mjs` (`npm run presentar`, opción `--sin-abrir`), `scripts/respaldo.mjs` (`npm run respaldo`), `scripts/lib/plantilla-respaldo.mjs`, `scripts/lib/notas.mjs`.
  - Verificación: `revisar-presentador.mjs` (19 pruebas de sincronía y cronómetro en dos pestañas), `revisar-respaldo.mjs` (apertura por `file://`, imágenes y teclado, huella del contenido) e `informe-presentador.mjs`. `revisar-pagina.mjs` exporta `vigilar` y `bloquearExternas`.
  - `respaldo/` versionado (4,8 MB) y `vista-previa/escenario.html` actualizado.
- Decisiones:
  - El presentador no guarda parada propia: refleja en su almacén el estado que publica la vista principal y envía órdenes. La ida y la vuelta pasan por el almacén de la vista principal. Saludo cada 2 s; sin respuesta en 5 s, aviso «Sin vista principal».
  - Teclas del presentador: las de la vista principal salvo F, C y A. Un presentador inalámbrico funciona con cualquiera de las dos ventanas al frente.
  - Cronómetro: arranca con «Iniciar»; el tiempo se asigna al momento de la parada actual. Desvío por momento = real − meta. Desvío acumulado = momentos visitados más el actual solo cuando excede su meta. Con desvío acumulado mayor que la tolerancia (1 min), las paradas saltables se resaltan y «Siguiente» ofrece omitir la saltable. Registro en `localStorage` (sobrevive a una recarga; puerto fijo 4320 para conservarlo entre reinicios del servidor). «Reiniciar» solo en pausa.
  - Respaldo: una imagen por parada y por paso (34), 1920×1080, JPEG de calidad 75, con la interfaz visible (es lo que vería la audiencia). Mismas teclas de la vista principal (más Inicio y Fin) y hash `#p=ID&paso=N`. Ayuda breve en pantalla hasta la primera tecla. Las notas no aparecen en la página compartida; van en `notas.md` con inicio previsto, número de diapositiva, ficha y fuentes.
  - La huella del respaldo cubre `paradas.json` y `fuentes.json`; un cambio visual de la maqueta no la altera. Regenerar el respaldo al cerrar las etapas 5 a 11 que cambien la escena, y en la etapa 14.
- Criterios de aceptación:
  - `vista-previa/escenario.html` actualizado y en el commit: cumplido (866 kB).
  - Ventanas sincronizadas en ida y vuelta: cumplido. Botones, teclado e índice del presentador mueven la principal; flechas, hash y modo de la principal llegan al presentador (19 de 19 pruebas).
  - Cronómetro con desvío frente a la meta de cada momento: cumplido (reloj simulado: M0 −2:00, M1 +1:00, acumulado +2:00 con aviso de retraso; pausa y recarga conservan el tiempo).
  - Respaldo sin servidor: cumplido (34 de 34 imágenes por `file://`, teclado correcto, cero solicitudes).
  - Prueba manual de Alejandro (compartir la pestaña principal en videoconferencia y mirarla desde un segundo dispositivo): pendiente, no se puede hacer en la nube.
- Verificación: correcto. Cero errores de consola y cero solicitudes externas en todas las cargas, incluidas las dos pestañas del presentador, el archivo único y el respaldo; 7 llamadas de dibujo; 2,6 cuadros por segundo con SwiftShader (referencia); archivo único de 866 kB. `npm run presentar -- --sin-abrir` sirve las dos vistas (respuesta 200); la apertura automática del navegador no se probó en la nube.
- Pendientes:
  - Prueba manual de Alejandro en el MacBook Air: `npm run presentar`, arrastrar la pestaña del presentador a otra ventana, compartir solo la principal en la plataforma de videoconferencia y mirarla desde un segundo dispositivo. Anotar el resultado aquí. Comprobar también el presentador inalámbrico con cada ventana al frente.
  - Revisar la vista del presentador a la resolución del portátil (`verificacion/capturas/presentador.png` a 1440×900): el índice queda corto y se desplaza.
  - Regenerar `respaldo/` cuando cambie la escena (etapas 5 a 11) y en la versión congelada (etapa 14).
  - Pendientes heredados de la etapa 3: fuente `resumenes` en pantalla, encuadre de P17 y P21, fluidez y teclas en el MacBook Air, lil-gui en modo autor.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 5. Coberturas y matriz del paisaje.

### 2026-11-04 · Etapa 5.a. Vegetación natural y matriz cañera

- Modo continuo: propuesta sin espera de aprobación. Sesión en la nube, sin fuentes. La etapa 5 se divide como prevé `PLAN.md`: 5.a (vegetación natural, matriz cañera, coberturas por escenario con transición y leyenda) y 5.b (mosaico campesino, ciudad y vías).
- Hecho:
  - `src/coberturas/`: `tipos.js` (color, altura de la tesela, densidad de vegetación, forma de la leyenda, clases por zona, orden de asignación y reservas; sin Three.js, lo usa también el validador), `unidades.js`, `asignacion.js`, `teselas.js`, `vegetacion.js`, `geometrias.js`, `metricas.js` y `coberturas.js` (montaje, suscripción a `escenario` y `liviano`, transición e interfaz para la verificación).
  - `contenido/territorio.json`: bloque `coberturas` con nombre y rótulo corto de nueve tipos y la leyenda (título, nota «Proporciones ilustrativas» y escalas en que se ve). `contenido/escenarios.json`: `coberturas` de cada escenario por zona y clase de unidad, y `proporciones_coberturas` (nota y estado borrador).
  - `src/ui/leyenda.js`: leyenda arriba a la derecha, dos columnas en el ancho de la ficha, icono con forma y color propios por tipo; muestra solo los tipos presentes en el escenario y se ve en las escalas vereda, cuenca, territorio y región.
  - Validador: `scripts/lib/revisar-proporciones.mjs` (cada tipo con definición, nombre y rótulo de 18 caracteres como máximo; zonas, clases y tipos admitidos; fracciones entre 0 y 1 con suma no mayor que 1).
  - Verificación: `scripts/lib/revisar-coberturas.mjs` (proporciones y aislamiento por escenario, extensión de la caña en S1, transiciones animadas a S1, S3 y S2, modo liviano, leyenda, llamadas de dibujo y una captura por escenario en `capturas/coberturas-S0.jpg` a `S3.jpg`); huella de coberturas igual en la segunda carga y en el archivo único; la leyenda entra en la comprobación de superposición de las fichas.
- Decisiones:
  - Unidades sobre una rejilla de teselas de 6 unidades alineada con el terreno: parcelas de 5 a 10 por 7 a 9 teselas en el plano y el piedemonte (el retiro de 1,5 en su borde deja ver linderos y caminos), orillas de 36 unidades de largo a cada lado de los cauces (18 en el río Cauca, 15 en el tributario, 11 en las quebradas), celdas de 5 × 5 teselas en el bosque altoandino y el páramo. El límite entre zonas sigue al del color del terreno.
  - Asignación por grupo (zona y clase): cada tipo toma su fracción en un orden fijo. Humedal por cercanía a su ancla; bosque seco por dispersión con distancia mínima decreciente y lejos de los cauces (fracción baja, relictos aislados); ripario por dispersión (orillas fragmentadas en S0, continuas en S3); caña de occidente a oriente con ruido; caña orgánica y silvopastoreo por manchas; pastura al azar. Entre escenarios cambian solo las unidades necesarias.
  - S1: la caña orgánica ocupa parte de la misma extensión de caña de S0 (comprobado), cerca de una cuarta parte, en línea con la ficha de P17 («más del 20 %» en la cuenca baja del Amaime). S2 repite S0 hasta la 5.b. S3: en las parcelas del plano, caña convencional 14 %, caña orgánica 34 %, silvopastoreo 24 %, pastura 4 %, bosque seco 14 % y humedal 10 %; orillas con bosque del 90 al 95 %. Todos los valores son ilustrativos y quedan en borrador.
  - Reservas: ciudad (radio 70), cabeceras (22), ingenio (20) y lote (16) quedan sin cobertura para las etapas 5.b, 7 y 9; F1 (46) muestra silvopastoreo provisional hasta la etapa 6.
  - Transición de 2 s: cada unidad e instancia crece o se hunde con curva suave y retardo propio (inicios repartidos en el 45 % del tiempo); salto máximo de 0,023 por cuadro a 60 cuadros por segundo. Una transición interrumpida parte del estado intermedio. La carga inicial y `#captura=1` aplican el escenario sin transición; por eso las coberturas se montan después de la primera parada.
  - Al terminar una transición, lo oculto queda con color cero y fuera del dibujo: el estado no depende del camino recorrido y coincide con la carga directa. Solo se dibujan las instancias visibles o en transición; el modo liviano dibuja la mitad de ellas, repartida en todo el territorio.
  - Colores: caña convencional amarillo verdoso, caña orgánica verde esmeralda con la misma altura de bloque, pastura color paja, silvopastoreo verde claro con árboles dispersos, bosque seco oliva denso, humedal verde azulado con juncos, ripario verde con guadua, bosque altoandino de copas altas y oscuras, páramo con frailejones. Cada tipo tiene además forma propia en la leyenda.
  - Verificación: el inicio de un vuelo de cámara se detecta por el registro del último vuelo antes y después de la acción (con la escena más pesada, el vuelo podía terminar antes de la consulta); la holgura de la transición de coberturas es el intervalo entre cuadros medido durante ella.
- Criterios de aceptación:
  - En S0 la matriz de caña domina el plano y los relictos se ven aislados: cumplido. Caña en el 84 % del plano; 8 relictos, 6 aislados (60 unidades o más de borde a borde de otro bosque) y ninguno contiguo.
  - El cambio de escenario modifica las coberturas sin cortes: cumplido. Transiciones a S1 (76 elementos), S3 (6.708) y S2 (6.741) con elementos a medio camino en cada cuadro, 2 s declarados (2,4 a 2,5 s medidos con SwiftShader, dentro de un intervalo entre cuadros) y estado final igual a la carga directa.
  - Menos de 200 llamadas de dibujo: cumplido (17). 50 cuadros por segundo: pendiente en el MacBook Air (1,5 con SwiftShader, antes 2,7; 0,9 millones de triángulos, antes 0,5).
- Verificación: correcto. Cero errores de consola y cero solicitudes externas en todas las cargas; 17 llamadas de dibujo; generación de coberturas en 171 ms; archivo único de 900 kB; unos 3 min 15 s en total.
- Pendientes:
  - Etapa 5.b: mosaico campesino de la ladera (café con sombrío, plátano, frutales, huertas), ciudad, cabeceras y vías (los caminos pueden seguir los linderos entre parcelas); proporciones de S2 y S3 con el mosaico; regenerar `respaldo/`.
  - Revisión de Alejandro: proporciones por escenario, rótulos y colores de la leyenda.
  - Etapa 6: reemplazar el silvopastoreo provisional de F1 por la finca (P06: silvopastoril, caña agroecológica, guadual, bosque, frutales y corredores).
  - MacBook Air: cuadros por segundo en la vista general con coberturas, con y sin modo liviano.
  - Pendientes heredados: prueba manual del presentador en videoconferencia, fuente `resumenes` en pantalla, encuadre de P17 y P21, lil-gui en modo autor.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 5.b. Mosaico campesino, ciudad y vías.

### 2026-11-04 · Etapa 5.b. Mosaico campesino, ciudad y vías

- Modo continuo: propuesta sin espera de aprobación. Sesión en la nube, sin fuentes.
- Observación de Alejandro durante la sesión (MacBook Air): la escena se mueve con fluidez; pide más realismo en la vegetación porque los árboles se ven demasiado facetados. Decisión D5 cambiada de «maqueta estilizada» a «realismo de maqueta» (`GUION.md`, sección 12; `PLAN.md`, sección 2.2). La vegetación nueva de la 5.b se construye con especies reconocibles, copas con racimos de hojas, variación de color y niveles de detalle. La etapa 5.c (dirección de arte) queda registrada en `PLAN.md`: el mismo estilo en la vegetación de la 5.a (bosque ripario, guadua, caña, frailejón), viento leve, sombras suaves, oclusión ambiental y desenfoque de miniatura, con el modo liviano y la legibilidad en videoconferencia como límites.
- Hecho:
  - Vías (`src/vias/`): `red.js` (tres categorías y doce tramos de red entre entidades de `territorio.json` y puntos del borde), `trazado.js` (camino de menor costo sobre la rejilla de teselas, vecindad de 16, costo por pendiente al cuadrado, cruce de cauces y áreas que se rodean, reutilización de tramos; suavizado de Chaikin, recorte en la ciudad y las cabeceras, tramos de puente) y `vias.js` (cinta sobre el relieve, línea central discontinua en las troncales, tablero en arco leve con baranda; una malla). Las teselas bajo la calzada quedan fuera de las parcelas.
  - Asentamientos (`src/asentamientos/`): `trama.js` (cuadrícula girada, plaza central con árboles, lotes en el perímetro de cada manzana, torres en el centro de la ciudad) y `asentamientos.js` (placas de calle y andén, edificaciones, tejados a dos aguas y árboles urbanos; tres mallas instanciadas).
  - Mosaico campesino: la ladera tiene parcelas pequeñas (2 a 4 por 2 a 4 teselas) y cuatro tipos nuevos en `tipos.js` (café con sombrío, plátano, frutales, huerta). Teselas de ladera sobre los vértices de la rejilla del terreno y con su misma diagonal, paralelas al relieve. Criterios nuevos de asignación: `cota` (de abajo hacia arriba con ruido) y parámetros de escala y desfase en `manchas`.
  - Especies (`formas.js`, `especies.js`): racimo de hojas (icosaedro con relieve, normales suaves y color por vértice), tallo, hoja plegada en arco que se seca en el borde, fruto, cono, caja y unión con oclusión simulada. Guamo de sombrío, cafeto con cerezas, plátano con racimo y bellota, cítrico con frutos, mango con brotes, era de hortalizas con seis tonos y maíz con espiga, cada uno en nivel «cerca» y «lejos».
  - `instancias.js`: clase genérica de elementos instanciados (transición, modo liviano y dos niveles de detalle por celdas de 60 unidades). La vegetación de la 5.a (`vegetacion.js`) usa el mismo módulo. `detalle.js` mide la distancia de cada celda a la cámara antes de dibujar las teselas (primeras en el orden de dibujo). `mosaico.js` genera los puestos: hileras en curva de nivel, tresbolillo, eras alineadas y maíz por ciclos de hileras, guamo y plátano dispersos en el café. `rejilla.js` comparte la rejilla de teselas y las distancias a los cauces entre coberturas y vías.
  - Contenido: proporciones de la ladera por escenario y nota de `proporciones_coberturas` (`escenarios.json`); nombres y rótulos de los cuatro tipos (`territorio.json`). Leyenda con forma propia para cada tipo nuevo.
  - Verificación: `scripts/lib/revisar-paisaje.mjs` (ladera por escenario, diversificación de S2 y S3, niveles de detalle en la vista general, a escala de finca y de planta, modo liviano de cerca, llamadas de dibujo por vista, vías y asentamientos, capturas `mosaico-cerca.jpg` y `ciudad.jpg`); tiempos de generación por parte; la huella de determinismo incluye vías y asentamientos.
  - `PLAN.md`: etapa 5.c.
- Decisiones:
  - Ladera (valores ilustrativos, borrador): S0 y S1 con pastura 0,40, café 0,30, plátano 0,10, frutales 0,06 y huerta 0,04 en las parcelas; S2 con pastura 0,24, café 0,30, plátano 0,12, frutales 0,12 y huerta 0,12 (las familias en red diversifican); S3 con pastura 0,06, silvopastoreo 0,10, café 0,34, plátano 0,12, frutales 0,18 y huerta 0,14. Orillas de ladera con ripario 0,45 en S0 a S2 y 0,95 en S3. El café y el plátano ocupan la franja baja de la ladera; las huertas, puntos dispersos; los frutales, manchas.
  - S2 conserva la matriz del plano de S0: la territorialización en red se ve en la ladera y, en etapas posteriores, en mercados y vínculos.
  - Umbrales de detalle (distancia de la cámara a la celda): guamo 480; cítrico y mango 420; plátano 400; eras y maíz 220; cafeto 200. A escala de finca (cámara a 450) solo la parte cercana del encuadre pasa a detalle; a escala de cuenca, territorio y región todo queda simple. El modo liviano fuerza el nivel simple.
  - Las nueve cabeceras se dibujan en todos los escenarios; CAB8 y CAB9 existen como pueblos y lo que se suma en S2 es su mercado. Las vías y los asentamientos no cambian con el escenario.
  - Árboles urbanos en el nivel simple del guamo (pequeños en pantalla). La vegetación de la 5.a conserva su estilo hasta la 5.c.
- Criterios de aceptación (etapa 5 completa):
  - En S0 la matriz de caña domina el plano y los relictos se ven aislados: cumplido (caña en el 84 % del plano; 6 de 8 relictos aislados, ninguno contiguo).
  - El cambio de escenario modifica las coberturas sin cortes: cumplido (transiciones a S1, S3 y S2 con 76, 15.357 y 10.339 elementos, todos a medio camino en algún cuadro; estado final igual a la carga directa; salto máximo de 0,023 por cuadro a 60 cuadros por segundo). La fluidez se juzga en el equipo.
  - Menos de 200 llamadas de dibujo: cumplido (36 en la vista general, 44 a 48 de cerca, 23 en liviano). 50 cuadros por segundo: pendiente de medir en el MacBook Air con la escena de la 5.b.
- Verificación: correcto. Cero errores de consola y cero solicitudes externas en todas las cargas; generación de coberturas y vías en unos 500 ms; archivo único de 928 kB; unos 6 min en total. Con la escena de la 5.b, SwiftShader tarda hasta 2 s por cuadro con sombras: una transición de coberturas alcanzó a pasar sin cuadro intermedio y un vuelo midió más de 3 s. Corrección: las transiciones de escenario y los vuelos de cámara se miden en modo liviano (la prueba revisa la animación, no el rendimiento), y la holgura de los vuelos es el intervalo máximo entre cuadros medido durante el vuelo, como ya se hacía con las coberturas.
- Pendientes:
  - Etapa 5.c: dirección de arte (ver `PLAN.md`).
  - MacBook Air: cuadros por segundo en la vista general, a escala de finca en la ladera (P04, P23) y a escala de planta, con y sin modo liviano. Si no alcanza, bajar los umbrales de detalle en `especies.js`.
  - Revisión de Alejandro: proporciones de la ladera, rótulos y colores nuevos de la leyenda, red vial (`src/vias/red.js`), trama de la ciudad y las cabeceras.
  - Etapa 6: reemplazar el silvopastoreo provisional de F1 por la finca; las vías veredales ya llegan a F2 y F3.
  - Pendientes heredados: prueba manual del presentador en videoconferencia, fuente `resumenes` en pantalla, encuadre de P17 y P21, lil-gui en modo autor.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 5.c. Dirección de arte.

### 2026-11-04 · Ajuste del plan: caña en la etapa 5.c

- Observación de Alejandro sobre la vista general: la caña se ve como bloques planos escalonados.
- Hecho: `PLAN.md`, etapa 5.c. La caña pasa a tener tallos instanciados con hojas cerca de la cámara (generados por celda), superficie con surcos y altura irregular a distancia, lotes de tres edades (recién cortado, en crecimiento, maduro) fijos por lote, y bordes de lote con tallos visibles. Dos criterios de aceptación nuevos y el modo liviano retira también los tallos cercanos. Tamaño de la etapa: grande, con división prevista (vegetación y caña; luz y posproceso).
- Siguiente: Etapa 5.c. Dirección de arte.

### 2026-11-04 · Etapa 3.b. Modo libre ampliado

- Modo continuo. Pedido de Alejandro al abrir la sesión: doble clic para volar a un punto del relieve, flechas o WASD para avanzar sobre el paisaje, la cámara nunca bajo el relieve ni fuera de la maqueta, movimientos suaves. Se registró como etapa 3.b en `PLAN.md` (amplía la navegación de la etapa 3) y se ejecutó antes de la 5.c, que sigue como etapa siguiente. Sesión en la nube, sin fuentes.
- Verificación inicial (`npm run verificar`): correcta.
- Hecho:
  - `src/navegacion/libre.js`: doble clic sobre el lienzo (solo en modo libre) que pide al estado un vuelo con `punto` en lugar de `ancla`; marcha con flechas y WASD (Mayús triplica la rapidez) con aceleración y frenado exponenciales, rapidez proporcional a la distancia al objetivo, objetivo que sigue la altura del relieve y frenado progresivo junto al borde; altura mínima de la cámara en cada cuadro del modo libre.
  - `src/navegacion/limites.js`: punto del relieve o del agua bajo un rayo (marcha y bisección sobre `superficie`, recortada a la caja de la maqueta), relieve vecino (máximo en un círculo de 12 unidades), corrección de altura y límite del objetivo.
  - `camara.js`: el bloque de cámara admite `punto { x, y, z }`. `escena.js`: funciones por cuadro, después de los controles y antes del dibujo (una que falla se registra y sale). `teclado.js`: en modo libre deja flechas y WASD a `libre.js`. `foco.js`: en modo libre la botonera toma el objetivo actual. `main.js`: monta el modo libre y amplía `window.escenario` para la verificación.
  - Verificación: `scripts/lib/revisar-libre.mjs` (en la página del recorrido) y vuelo por doble clic en la medición de transiciones; sección «Modo libre» en el informe y captura `libre.jpg`.
  - `PLAN.md`: tabla de teclas y párrafo del modo libre (sección 3.4), mención en la 3.6 y etapa 3.b.
- Decisiones:
  - Doble clic: conserva el azimut, reduce la distancia a la mitad (mínimo 90), limita la elevación entre 20 y 70 grados y dura de 1,5 a 2,5 s según el desplazamiento. Un tercer clic seguido cuenta como clic triple y no vuela: para acercar otra vez basta un doble clic nuevo tras una pausa breve.
  - Marcha: 0,35 de la distancia al objetivo por segundo, entre 25 y 400 unidades por segundo; respuesta de 6 por segundo. Junto al borde, la componente hacia afuera frena en la distancia de medio segundo de marcha.
  - Cámara sobre el relieve vecino: margen de 14 unidades o 4 % de la distancia (mayor que el plano cercano de 10), alcanzado con suavidad; piso de 6 que nunca se cruza. Se aplica en cada cuadro del modo libre, también durante la órbita y el vuelo; el recorrido conserva su regla propia y las paradas no cambian.
  - Teclas: en modo libre, ← y → mueven la cámara (Av Pág, Re Pág y espacio siguen avanzando el recorrido, igual que el presentador inalámbrico); A mueve a la izquierda, y la tecla A muestra las anclas solo fuera del modo libre. Sin arrastre lateral con el ratón: el criterio «sin desplazamiento» de la verificación se refiere al arrastre.
- Criterios de aceptación:
  - Doble clic: cumplido. Vuela al punto señalado (error de 1,1 unidades; distancias 2500 → 1250 → 625 con dos dobles clics); vuelo medido de 1,64 s para 1,6 declarados; sin efecto en el recorrido ni sobre el fondo fuera de la maqueta.
  - Flechas y WASD: cumplido. W avanza 328 unidades en la dirección de la vista y → 219 a la derecha, sin cambiar de parada; las flechas del recorrido siguen correctas en ambos sentidos.
  - Cámara sobre el relieve y objetivo dentro de la maqueta: cumplido. Con Mayús + A durante 30 s el objetivo llega al borde (holgura 0) sin salir; una cámara hundida 43 unidades sube al piso en el primer cuadro y al margen de 14 en un segundo.
  - Movimientos sin saltos: cumplido. El primer cuadro de la marcha es el 26 % del paso mayor y ningún cuadro cambia más que eso; la llegada al borde también (27 %); la marcha se detiene al soltar. A distancia 225 sobre la ladera, la altura de la cámara cambia como máximo 0,2 unidades de un cuadro al siguiente.
  - Tecla O: cumplido (vuelve a la cámara de la parada con desvío menor de 0,5).
  - Pendiente: prueba manual de Alejandro en el MacBook Air.
- Verificación: correcta. Cero errores de consola y cero solicitudes externas; unos 6 min. La primera corrida falló por la prueba nueva: el hash ya era `#p=P01` y reescribirlo no dispara `hashchange`, de modo que la cámara seguía en F1 y no había fondo para el doble clic fuera de la maqueta. Corrección: la revisión vuelve a P01 con `irA`. Vista previa regenerada (`vista-previa/escenario.html`, 933 kB); el respaldo en imágenes no cambia, porque las paradas son las mismas.
- Pendientes:
  - Prueba de Alejandro en el MacBook Air: rapidez de la marcha, sensación del doble clic y altura mínima de la cámara. Los valores están en `MARCHA`, `VUELO` (`libre.js`) y `MARGEN` (`limites.js`).
  - Posibles mejoras fuera de alcance: arrastre lateral con el ratón, gestos táctiles y un marcador breve en el punto de destino.
  - Pendientes heredados de la 5.b.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 5.c. Dirección de arte.

### 2026-11-04 · Etapa 5.c.a. Vegetación y caña

- Modo continuo: propuesta sin espera de aprobación. Sesión en la nube, sin fuentes. Verificación inicial correcta.
- División: la 5.c se dividió según su propia previsión en `PLAN.md`: 5.c.a (vegetación y caña, esta sesión) y 5.c.b (viento, sombras suaves, oclusión ambiental, desenfoque de miniatura, legibilidad y medición en el MacBook Air). La 5.c.b quedó escrita en `PLAN.md`.
- Hecho:
  - `src/coberturas/arboles.js`: especies de la vegetación natural, de la pastura y del silvopastoreo con niveles «cerca» y «lejos», escala, proporción de copa, tintes y umbral de detalle propios: samán (pastura y silvopastoreo), árbol de bosque seco (con follaje amarillento en parte de los individuos), ceiba emergente con aletones, árbol ribereño, guadua (culmos en arco con follaje en la mitad alta), árbol altoandino, helecho arbóreo, frailejón (falda de hojas secas, roseta plateada e inflorescencias) y junco con enea. Al final, las matas de caña del nivel cercano.
  - `vegetacion.js`: una clase instanciada por especie con densidad por tipo en `tipos.js` (reemplaza la copa facetada única y `geometrias.js`, retirado). Las especies de la 5.a pasan por `instancias.js` con dos niveles de detalle, como las de la 5.b. `instancias.js` admite `sombra: 'cerca'` (en los rodales densos de bosque seco, ribereño, guadua y bosque altoandino solo proyecta sombra el nivel cercano).
  - Silvopastoreo: setos de leucaena en hileras (`mosaico.js`, `especies.js`) además de los samanes dispersos.
  - Caña: edad por lote (`asignarCana` en `asignacion.js`, orden aleatorio estable con las fracciones de `escenarios.json`, `edades_cana`) y rumbo de las hileras (lado mayor del lote, perpendicular en el 30 % de los lotes, desvío de ±6°). `teselas.js`: altura del bloque según la edad (0,3, 1,55 y 2,7), color por edad y manejo, tapa subdividida e irregular (`factorCana`), atributos `marca` y `cana` para el sombreador y lectura del estado por lote. `superficie.js`: sombreador de la tapa (hileras y entresurcos con relieve en la luz, rastrojo y suelo en el lote recién cortado, follaje, espigas en la caña madura) y de las caras del borde (tallos con nudos, franja de hojas, pie en sombra), con atenuación según los píxeles por periodo.
  - `cana.js`: matas de caña cercanas (dosel sobre las hileras, tallos con hojas frente a la cara del borde y espigas en la caña madura) en las celdas de caña a menos de 460 unidades de la cámara y dentro del encuadre; se generan al acercarse con semilla por celda, se guardan y llenan un cupo (12.000 de dosel, 6.000 de borde, 4.000 espigas) desde la celda más cercana. Siguen la altura, el peso de caña y el color de su lote durante las transiciones; el lote recién cortado no lleva matas; el modo liviano las retira.
  - `formas.js`: tallo curvo en tramos (`arco`). Contenido: bloque `edades_cana` en `escenarios.json` (nota y fracciones, borrador) y su revisión en `revisar-proporciones.mjs`.
  - Verificación: `scripts/lib/revisar-vegetacion.mjs` (materiales sin facetas, lotes por edad en S0, S1 y S3, alturas del bloque, matas de caña en la vista general, a escala de finca y de planta y en modo liviano, capturas `cana-cerca.jpg` y `vegetacion-ribera.jpg`) y sección «Vegetación y caña» en el informe.
- Decisiones:
  - Edades (valores ilustrativos, borrador): recién cortado 0,20, en crecimiento 0,35 y maduro 0,45 de los lotes. La caña orgánica conserva la edad del lote; colores por edad para cada manejo (pajizo, verde claro y el color de la leyenda).
  - Surcos exagerados como en una maqueta: hileras cada 4 unidades, visibles en la vista general; cada dibujo del sombreador se atenúa a su promedio cuando su periodo baja de unos 2 píxeles (sin parpadeo).
  - Tallos de borde en dos niveles: en el nivel simple, la cara del bloque dibuja los tallos (sin geometría); cerca de la cámara, matas instanciadas frente a esa cara. Un lote recién cortado deja ver la cara de tallos del lote vecino.
  - Umbrales de detalle de la vegetación ajustados a la maqueta de 1200 × 900 unidades: samán 260, ceiba 300, bosque seco, ribereño, guadua y altoandino 220, helecho y frailejón 200, leucaena 200, junco 150. Con los primeros valores (450 a 600) la escala de planta llegaba a 7,5 millones de triángulos.
- Criterios de aceptación (5.c.a):
  - Ningún árbol facetado a escala de finca o vereda: cumplido (ningún material facetado en la vegetación; las copas lejanas son racimos con normales suaves).
  - Caña sin bloques planos: cumplido (surcos y tapa irregular en la vista general; matas con hojas a escala de finca y de planta; tallos en las caras del borde y matas de borde cercanas).
  - Tres edades distinguibles y fijas por lote: cumplido (alturas 0,3, 1,55 y 2,7 con color propio; en S0, 59 lotes recién cortados, 107 en crecimiento y 149 maduros; S1 conserva los mismos números por edad). S1 conserva la extensión de la caña de S0 y las transiciones terminan iguales a la carga directa.
  - Modo liviano: retira las matas cercanas y reduce instancias (cumplido); oclusión, desenfoque, viento y sombras suaves pasan a la 5.c.b.
- Verificación: correcta. Cero errores de consola y cero solicitudes externas; huella de coberturas igual en la segunda carga y en el archivo único (950 kB); ningún material facetado. Llamadas de dibujo: 40 en la vista general, 45 a escala de finca, 66 a escala de planta y en la vista de la caña de cerca, 28 en liviano. Triángulos: 1,87 millones en la vista general (antes 1,54), 2,6 a escala de finca, 3,7 a escala de planta, 4,5 en la caña de cerca (lote a 70 unidades), 0,87 en liviano de cerca. Matas de caña: 7.646 de dosel y 6.000 de borde (cupo) a escala de finca; 3.172 y 2.151 a escala de planta; ninguna en la vista general ni en liviano. Transiciones a S1, S3 y S2 con elementos a medio camino y final igual a la carga directa. Vista previa y respaldo en imágenes (34 de 34) regenerados.
- Pendientes:
  - Etapa 5.c.b: luz y posproceso (ver `PLAN.md`).
  - MacBook Air: cuadros por segundo con la escena de la 5.c.a en la vista general y a escala de finca, planta y suelo, con y sin modo liviano. Si no alcanza: umbrales en `arboles.js` y `especies.js`, cupo en `cana.js`.
  - Revisión de Alejandro: especies y colores de la vegetación, fracciones de edad de la caña, aspecto de las espigas y de los surcos.
  - Etapa 7: el lote de la escala de planta queda junto a lotes de caña de edad aleatoria; si la parada necesita caña madura al lado del lote, fijar la edad de esos lotes.
  - Pendientes heredados de la 5.b y la 3.b.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 5.c.b. Luz y posproceso.

### 2026-11-04 · Ajuste del plan: caña solo con hojas

- Observación de Alejandro sobre la 5.c.a, con dos capturas y un esquema de referencia: las espigas de la caña madura parecen mazorcas y el lote se lee como un monocultivo de maíz; la tapa del bloque sigue viéndose como una mesa verde lisa con un borde lineal. Pide que la caña se vea solo con sus hojas, fácil de reconocer como caña y distinta del maíz (sin mazorca ni flores). Las edades quedan a criterio: se conservan por altura y color, sin espigas, hasta su revisión.
- Rendimiento: el archivo HTML descargado corre con fluidez en su computadora, sin trabas.
- Hecho: `PLAN.md`, etapa 5.c.b reescrita («Caña con hojas y luz de diorama»): la caña va primero (sin espigas, mata de tallos con nudos y hojas en arco según la referencia, tapa bajo el dosel, bordes con hojas que caen sobre la cara de tallos, textura de hojas a distancia) y la luz y el posproceso después, con división en 5.c.c si no alcanza. Dos criterios nuevos de aceptación. Esquema de referencia guardado en `referencias/cana-mata.webp`.
- Nota: una de las capturas muestra árboles facetados; parece de una versión anterior a la 5.c.a (la vista previa actual ya no los tiene).
- Siguiente: Etapa 5.c.b. Caña con hojas y luz de diorama.

### 2026-11-04 · Etapa 5.c.b. Caña con hojas

- Modo continuo: propuesta anotada en la respuesta, sin espera de aprobación. Sesión en la nube, sin fuentes. Verificación inicial correcta.
- División: la 5.c.b se dividió según su propia previsión en `PLAN.md`: 5.c.b (caña, esta sesión) y 5.c.c (luz de diorama y posproceso: viento, sombras suaves, oclusión ambiental, desenfoque de miniatura, legibilidad y medición en el MacBook Air). La 5.c.c quedó escrita en `PLAN.md`.
- Hecho:
  - `src/coberturas/mata.js` (nuevo): mata de caña según la referencia `referencias/cana-mata.webp`. Siete tallos rectos y algo inclinados (tres en el nivel lejano) con color propio de verde amarillento a morado; cuatro hojas por tallo desde el tercio superior (una erguida y tres en arco con la punta caída y algo amarilla); tres hojas secas en la base. Sin espiga, flor ni mazorca. 430 triángulos en el nivel cercano y 66 en el lejano. Reemplaza `matasCana` de `arboles.js` (dosel, borde y espiga de la 5.c.a).
  - `cana.js`: la misma mata para el dosel y el borde, en dos niveles: detallado en las celdas a menos de 130 unidades (cupo 4.500) y sencillo hasta 460 (cupo 26.000). Dosel en surco doble (dos líneas a ±0,6 de cada cresta, matas alternadas cada 1,7). Borde por dentro de la cara del lote. Material propio: el color del lote tiñe solo las hojas; los tallos conservan su color y llevan los nudos dibujados en el sombreador (anillo oscuro con un borde claro encima). Radio cubierto: distancia de la primera celda que el cupo deja incompleta (460 si todas tienen matas, 0 en la vista general y en liviano).
  - `superficie.js` y `teselas.js`: dentro del radio cubierto (uniforme `uCercaCana`, con un margen de 10 a 60 unidades), la tapa y las caras del lote bajan hasta la lámina (atributo `bajo`) y la tapa queda en sombra entre los tallos. Fuera del radio, la tapa muestra hileras y trazos de hojas sin las manchas claras de espiga, algo más oscura para empalmar con las matas; altura de la tapa más irregular (`factorCana`, ondas 0,12 y grumos 0,07).
  - `tipos.js`: cinco tonos de tallo y el color de las hojas secas; se retira el color de espiga.
  - Verificación: `revisar-vegetacion.mjs` cuenta dosel, borde y matas detalladas, informa el radio de la tapa hundida, falla si aparece una forma de espiga y agrega la vista y la captura `cana-suelo.jpg` (escala de suelo).
- Decisiones:
  - Tapa hundida hasta la lámina bajo las matas cercanas (primero se probó un dosel de hojas sobre la tapa bajada al 60 % y al 15 %: la tapa seguía leyéndose como mesa o plataforma). De cerca, el lote es suelo en sombra con matas enteras y se ven los tallos entre hileras; a distancia sigue el bloque con su altura.
  - Surco doble: la separación de 4 unidades entre surcos (exagerada para la vista general) dejaba entresurcos anchos de cerca. Dos líneas por surco cierran el dosel sin cambiar el periodo del dibujo lejano.
  - Nudos en el sombreador: cada tallo es un solo tramo y la mata detallada baja de 584 a 430 triángulos.
  - Sombras: el material de profundidad de las teselas no hunde la tapa; la tapa hundida queda bajo la sombra del bloque, lo que refuerza la sombra entre los tallos. Se revisa en la 5.c.c.
  - Edades: se conservan las tres por altura y color, sin espigas, hasta la revisión de Alejandro.
- Criterios de aceptación (5.c.b):
  - Caña reconocible a escala de suelo, planta y finca, sin espiga, flor ni mazorca y distinta del maíz: cumplido (mata de tallos con nudos y hojas en arco; formas cercanas `cana-cerca-cerca` y `cana-cerca-lejos`; capturas `cana-suelo.jpg` y `cana-cerca.jpg`).
  - Ningún plano verde liso ni línea recta de borde a la vista: cumplido dentro del radio con matas (tapa hundida y en sombra, matas de borde con hojas sobre el lindero). Más allá de 460 unidades el bloque conserva su silueta recta, con hileras, textura de hojas y altura irregular sin manchas claras; a esa distancia el borde ocupa pocos píxeles.
  - S1 conserva la extensión de la caña de S0 y cada transición termina igual a la carga directa: cumplido.
  - Modo liviano: retira las matas cercanas y la tapa hundida (cumplido); oclusión, desenfoque, viento y sombras suaves pasan a la 5.c.c, con la legibilidad y los cuadros por segundo.
- Verificación: correcta. Cero errores de consola y cero solicitudes externas; huella de coberturas igual en la segunda carga y en el archivo único (952 kB); ningún material facetado. Llamadas de dibujo: 40 en la vista general, 43 a escala de finca, 65 a escala de planta y en la caña a 70 unidades, 63 a escala de suelo, 28 en liviano. Triángulos: 1,87 millones en la vista general (sin cambio), 3,09 a escala de finca (antes 2,6), 4,65 a escala de planta (antes 3,7), 4,78 a escala de suelo, 5,94 en la caña a 70 unidades (antes 4,5), 0,87 en liviano. Matas de caña: 13.898 de dosel y 4.543 de borde a escala de finca; 5.525 y 1.595 a escala de planta (2.026 detalladas); ninguna en la vista general ni en liviano. Tapa hundida hasta 460 unidades a escala de finca, planta y suelo. Vista previa y respaldo en imágenes (34 de 34) regenerados.
- Pendientes:
  - Etapa 5.c.c: luz y posproceso (ver `PLAN.md`).
  - MacBook Air: cuadros por segundo con la escena de la 5.c.b en la vista general y a escala de finca, planta y suelo, con y sin modo liviano. Si no alcanza: umbral del nivel detallado y cupos en `cana.js`, umbrales en `arboles.js` y `especies.js`.
  - Revisión de Alejandro: aspecto de la mata (hojas, tallos, nudos), surco doble, oscuridad de la tapa bajo las matas, empalme entre la caña cercana y el bloque a unas 460 unidades, y si las tres edades aportan.
  - Etapa 7: el lote de la escala de planta queda junto a lotes de caña de edad aleatoria; si la parada necesita caña madura al lado del lote, fijar la edad de esos lotes.
  - Pendientes heredados de la 5.b y la 3.b.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 5.c.c. Luz de diorama y posproceso.

### 2026-11-05 · Etapa 5.c.c. Luz de diorama y posproceso

- Modo continuo: propuesta anotada en la respuesta, sin espera de aprobación. Sesión en la nube, sin fuentes. Verificación inicial correcta.
- Hecho:
  - `src/escena/viento.js` (nuevo): vaivén en el sombreador de vértices (después de la matriz de la instancia, en coordenadas de la maqueta), proporcional al cuadrado de la altura relativa de la forma y a la escala de la instancia, con una onda que recorre el plano y ráfagas lentas. `conViento` encadena el `onBeforeCompile` previo; alto y amplitud van en uniformes propios (un programa por tipo de material). Copas y hojas de `instancias.js` (1,2 % del alto en la punta; la cama de la huerta queda quieta) y matas de caña de `cana.js` (4,5 %; los tallos se mueven un 30 % de las hojas). Reloj quieto con `#captura=1` y en el navegador automatizado; fuerza 0 en el modo liviano.
  - `src/escena/posproceso.js` y `sombreadores.js` (nuevos): la escena se dibuja en un destino con MSAA 4 (color sRGB de 8 bits) y textura de profundidad. Oclusión ambiental desde esa profundidad, a media resolución y sin un segundo dibujo de la escena: normal reconstruida con los vecinos, 12 muestras en espiral con radio del 2,2 % del alto de la imagen (entre 0,4 y 8 unidades), rotación fija por píxel (patrón de Bayer de 4×4) y suavizado de 4×4 que respeta los saltos de profundidad. Composición y desenfoque de miniatura en dos pasadas separables (banda nítida de ±15 % del alto; radio máximo del 0,65 % del alto); la última escribe en sRGB. Sin oclusión ni miniatura, o en modo liviano, dibujo directo como antes.
  - `escena.js`: sol algo cálido (0xfff4e2, 2,05) y cielo algo frío; sombra PCF con radio 3 e intensidad 0,85; cifras de dibujo de todas las pasadas del cuadro (`info.autoReset` desactivado); `luz()` y `fijarViento(t)` para la verificación.
  - Estado y teclas: claves `miniatura` (tecla M) y `medidor` (tecla R). `parametros.js`: `#ao` y `#mini` (0 a 2) y `#viento` (0 a 3); 0 apaga, 1 por defecto. Vista del presentador: botón «Miniatura» y tecla M, sincronizados por el canal.
  - `src/ui/medidor.js` (nuevo, tecla R): cuadros por segundo (de cada segundo y media de cinco), duración media y peor del cuadro, llamadas, triángulos, relación de píxeles y efectos activos. Fuera de la interfaz: sigue visible con la tecla H.
  - Legibilidad: el rótulo «Esquema sin escala» va sobre un panel (era el único texto directo sobre la escena).
  - Verificación: `scripts/lib/revisar-luz.mjs` (nuevo), en una carga de 1920×1080: efectos por vista y llamadas de dibujo, captura igual tras seis cuadros más, viento visible con el reloj en 1,3 s y de vuelta en 0, tecla M, modo liviano (sin oclusión, miniatura, viento, sombra ni matas; al salir, captura igual a la referencia), textos de la interfaz en P01, P13 y P14 paso 2 (tamaño, contraste en el peor caso detrás del panel, fondo propio, filtros). Captura `luz-finca.jpg`. `revisar-presentador.mjs`: botón «Miniatura» y tecla M.
- Decisiones:
  - Oclusión desde la profundidad del dibujo principal: el `GTAOPass` de Three.js r186 falla con una profundidad externa (usa `normalRenderTarget`, que no existe en ese caso) y sin ella dibuja la escena otra vez con un material sustituto que ignora la tapa hundida y el viento. El sombreador propio evita el segundo dibujo (1,9 a 5,9 millones de triángulos).
  - Sombra: `PCFSoftShadowMap` está retirado en r186; el PCF actual usa `shadow.radius` con muestreo de Vogel. Mapa de 2048 (sin cambio); la intensidad 0,85 deja ver el color bajo la sombra.
  - Viento sin movimiento en la sombra proyectada (amplitud de 0,2 unidades en la copa de un árbol de 15).
  - Miniatura activa por defecto y suave; la tecla M y el presentador la apagan durante la clase si estorba.
  - Excepción de legibilidad: la marca «Borrador» de las fichas (0,7 rem, 16,8 px a 1920×1080) queda bajo 24 px; desaparece al marcar las fichas como `revisado`.
- Criterios de aceptación (5.c.c):
  - Modo liviano sin oclusión, desenfoque, viento, sombras ni matas de caña: cumplido.
  - Texto legible a 1920×1080 sin desenfoque sobre la interfaz: cumplido (118 textos de la interfaz en tres paradas con letra de 24 px o más y contraste mínimo de 6,48 en el peor caso; ningún texto directo sobre la escena; ningún filtro sobre la interfaz; el posproceso solo actúa sobre el lienzo). Excepción: la marca «Borrador».
  - 50 cuadros por segundo en el MacBook Air: pendiente de la medición de Alejandro con la tecla R. Menos de 200 llamadas de dibujo: cumplido (44 en la vista general, 47 a escala de finca, 69 a escala de planta, 67 a escala de suelo; 28 en liviano).
  - Escena idéntica en cada carga: cumplido (captura de la vista general igual en dos cargas, captura a escala de finca igual tras seis cuadros más y al salir del modo liviano; respaldo generado cuatro veces: 28 de 34 imágenes iguales byte a byte en las cuatro). Observaciones: en P17 a P21 cambian 26 píxeles (5 niveles como máximo) bajo el panel translúcido del botón «3 Finca», y alternan entre dos estados de una generación a otra; P03-3 cambió en la primera generación y quedó igual en las tres siguientes. Fuera de esos píxeles, la escena visible es idéntica.
- Verificación: correcta. Cero errores de consola y cero solicitudes externas; huellas de terreno y coberturas iguales en la segunda carga y en el archivo único (963 kB). Avisos «GPU stall due to ReadPixels» en la vista compilada, como en el informe anterior (del navegador sin pantalla). Cuadros por segundo con render por software: 0,8 a 0,9 con y sin posproceso (el posproceso cuesta cerca de un 10 % en ese render; referencia, no equivale al equipo de la prueba). Vista previa y respaldo en imágenes (34 de 34) regenerados.
- Pendientes:
  - MacBook Air: con la tecla R, cuadros por segundo en la vista general y a escala de finca, planta y suelo, con y sin la tecla V. Si no alcanza 50: probar `#ao=0` o `#mini=0` (cada uno quita sus pasadas), bajar `RELACION_PIXELES_MAX` de `escena.js` a 1,5 con el posproceso, o los umbrales de detalle y cupos de la 5.c.b.
  - Revisión de Alejandro: intensidad de la oclusión (`FUERZA_OCLUSION`), banda y radio de la miniatura (`MINIATURA` en `posproceso.js`), amplitud del viento (`VAIVEN` en `instancias.js` y `cana.js`), tono del sol y suavidad de la sombra (`SOMBRA` en `escena.js`).
  - Respaldo: revisar si los 26 píxeles que alternan bajo el botón «3 Finca» en P17 a P21 (y el cambio de P03-3 en la primera generación) vienen de la escena o del compositor (sin efecto visible).
  - Etapa 7: el lote de la escala de planta queda junto a lotes de caña de edad aleatoria; si la parada necesita caña madura al lado del lote, fijar la edad de esos lotes.
  - Pendientes heredados de la 5.c.b, la 5.b y la 3.b.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 6. Fincas y Estructura Agroecológica Principal (requiere fuentes).

### 2026-11-05 · Etapa 6.a. Fincas tipo, lindero, conectores y EEP

- Modo continuo: propuesta anotada en la respuesta, sin espera de aprobación. Sesión en la nube, sin fuentes. Verificación inicial correcta.
- División: la etapa 6 pide fuentes solo para el panel EAP (nombres y grupos de los diez criterios, León-Sicard 2021, cap. 3; Cleves-Leguízamo et al. 2017). Se dividió en 6.a (todo lo demás, sin fuentes nuevas) y 6.b (panel EAP, sesión local). Registrado en `PLAN.md`.
- Hecho:
  - `contenido/fincas.json` (nuevo, validado por `scripts/lib/revisar-fincas-contenido.mjs`): receta de cada finca (tamaño en teselas, rumbo de las franjas, casa, familia, lotes con uso, rótulo, área o peso, ubicación y divisiones, fracción de cercas vivas internas y del lindero, proporciones con fuente o ilustrativas) y rótulos de las capas. F1 con las áreas de Calle et al. (2022, §11.1): guadual 26 ha, bosque 14, frutales 5, silvopastoreo 140 en cuatro potreros, caña agroecológica 100 en dos lotes y corredores 2 ha como cercas vivas internas.
  - Generador (`src/fincas/region.js`, `lotes.js`, `trazado.js`, sin Three.js): región desde el ancla dentro del rectángulo de la receta, con esquinas recortadas por semilla, sin cruzar cauces (las vías la atraviesan); solar de la casa junto a una vía; lotes «cauce» desde la orilla, lotes «casa» desde el solar y el resto en franjas cortadas en el cambio de columna (linderos rectos); piezas sueltas unidas al lote vecino. Bordes del lindero y entre lotes, y cercas vivas elegidas por tramo recto o por par de lotes. Resultado: F1 163 teselas en 9 lotes, F2 48 en 5, F3 98 en 7, F4 212 en 4.
  - Coberturas: clase `lotes` con uso fijo en todos los escenarios (`unidades.js`; fuera de la asignación por proporciones y de las métricas del plano); F1 deja de ser reserva provisional. Cercas vivas de leucaena con un guamo cada tres plantas en el mosaico (`cercas.js`). Leyenda con los usos de las fincas (`tiposPresentes`).
  - Superposición (`escena.js`): una segunda escena dibujada después del posproceso, sin prueba de profundidad, para los trazos de las capas; `src/escena/lineas.js` dibuja segmentos sobre el relieve con ancho en píxeles y halo oscuro (LineSegments2).
  - `src/fincas/fincas.js`, `casa.js`, `estilo.js`: casa (vivienda o bodega) y familia de cuatro peones genéricos sin rasgos (GUION, precaución 7); lindero físico (2,2 px, con profundidad); trazos de conectores internos (ámbar) y externos (rosa), de la finca del punto de interés a escala de finca o menor y de todas desde la vereda; resaltado del agroecosistema menor (lote mayor del uso `lote_menor`, amarillo) y mayor (lindero, blanco).
  - `src/coberturas/eep.js`: contorno de la EEP del escenario (bosque ripario y guadual, bosque seco, humedal, bosque altoandino, páramo y agua) y conexión de cada finca: tramos del lindero cubiertos por dentro (lote de la EEP o cerca viva) con la EEP afuera.
  - Interfaz: columna derecha con la leyenda de coberturas, la leyenda de capas y el panel de usos de la finca (números, icono de la cobertura, área con fuente o «Proporciones ilustrativas»); marcadores numerados sobre los lotes y rótulos del resaltado sobre el punto más alto de su contorno (`src/ui/capas.js`, `capas.css`, `src/fincas/rotulos.js`).
  - Clic: además del ancla, el punto del relieve bajo el puntero dentro del lindero de una finca (`seleccion.js`).
  - Paradas: P04 con los pasos «Agroecosistema menor» y «Agroecosistema mayor»; P05 con «Conectores internos», «Conectores externos» y «Conexión con la EEP». Capas nuevas en `territorio.json`: `agroecosistema_menor`, `agroecosistema_mayor`, `conectores_internos` y `conectores_externos` (la capa `agroecosistema_menor_mayor` se retiró). Cámara más cerca en P04 (320), P05 (330) y P06 (340).
  - Verificación: `scripts/lib/revisar-fincas.mjs` (nuevo, en su propia carga): fracciones de F1 frente a sus áreas, distinción por composición y conectores, tamaño en pantalla a escala de finca, píxeles del color de cada conector en la vista de vereda con y sin la capa, pasos de P04 y P05, conexión con la EEP, clic dentro del lindero de F4 y capturas `fincas-finca.jpg` (las cuatro fincas) y `fincas-matriz.jpg` (vereda desde F1 y F3, con y sin la EEP). Textos a 1920×1080 también en P04 paso 2 y P06; superposición de la ficha con toda la columna derecha.
- Decisiones:
  - Trazos de las capas en una superposición sin profundidad y sin posproceso: se leen sobre copas y caña, con el mismo ancho en pantalla a escala de finca y de vereda.
  - Conexión con la EEP calculada en las coberturas, porque la EEP cambia con el escenario.
  - F3 se movió de z 0,25 a 0,275 en `territorio.json` (y se amplió a 12 × 10 teselas) para tocar la quebrada: su bosque conecta con la EEP. F2 se amplió a 11 × 9. GUION (sección 2) conserva la posición sugerida anterior; Alejandro decide si actualizarla.
  - Semilla del bosque seco (`semilla: 11` en `ASIGNACION`): al recortar la matriz con las fincas, los relictos de S0 quedaron con 4 de 8 aislados; con la semilla elegida, 7 de 8 aislados y ninguno contiguo. La métrica de relictos excluye los bosques de las fincas.
  - La leyenda de coberturas muestra los usos de las fincas en todos los escenarios: desde la 6.a la caña agroecológica de F1 está en S0 y la leyenda ya no cambia entre S0 y S1. La verificación compara la leyenda con los tipos presentes.
  - Proporciones y fracciones de cercas vivas de F2 a F4: valores de dibujo ilustrativos, rotulados en el panel de usos.
- Criterios de aceptación (6.a):
  - Las cuatro fincas se distinguen a escala de finca y de matriz: cumplido (distancia mínima entre composiciones 1,61, mínimo 0,3; cada finca de 233 a 396 px de lado a escala de finca; capturas `fincas-finca.jpg` y `fincas-matriz.jpg`).
  - Los conectores se leen en la vista de matriz: cumplido (vista de vereda desde F1: 2356 píxeles de conectores internos y 3360 de externos; desde F3: 1283 y 2562; ninguno sin la capa).
  - El panel EAP toma sus datos de `contenido/`: pendiente para la 6.b.
- Verificación: correcta. Cero errores de consola y cero solicitudes externas; huellas de terreno y coberturas iguales en la segunda carga y en el archivo único (991 kB). S0: caña en el 85 % del plano; relictos 8, aislados 7, contiguos 0. Llamadas de dibujo: 53 en la vista general (antes 44), 58 a escala de finca, 78 a escala de planta; 33 en liviano. Textos de la interfaz a 1920×1080 en cinco paradas (189 textos): letra mínima 24 px y contraste mínimo 6,48. Transición entre paradas medida desde el último paso de P05 (2,5 s declarada, 2,54 s medida). Primera corrida con tres fallas, corregidas en la sesión: aislamiento de relictos (semilla del bosque seco), leyenda (comparación con los tipos presentes) y transición entre paradas (P05 tiene pasos). Respaldo en imágenes (37 de 37) y vista previa regenerados.
- Pendientes:
  - 6.b: panel EAP con los diez criterios, sus grupos y valores; confirmar el reparto de los grupos (el PLAN dice «cinco ecosistémicos, cinco culturales»).
  - Revisión de Alejandro: recetas de F2 a F4, tamaño de las fincas, colores y anchos de las capas (`src/fincas/estilo.js`), casa y familia, distancias de cámara de P04 a P06, nueva posición de F3.
  - Etapa 10: las recetas no cambian con el escenario (F2 y F4 iguales en S3); si los escenarios deben transformar las fincas, añadir usos por escenario a la receta.
  - Etapa 9: la escuela agroecológica (0,66; 0,22) queda al norte de F3; revisar su relación con la finca al ubicar actores.
  - Pendientes heredados de la 5.c.c, la 5.c.b, la 5.b y la 3.b.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 6.b. Panel EAP (requiere fuentes).

### 2026-11-09 · Etapa 6.b. Panel EAP

- Modo continuo: propuesta anotada en la respuesta, sin espera de aprobación. Sesión en la nube, sin las fuentes locales. Verificación inicial correcta.
- Fuentes: sin `../Transition/` ni `../../Libros completos/`. Búsqueda en Google Drive sin resultados propios. Con un entorno personal nuevo (aprobado por Alejandro) se consultó en línea el artículo de Cleves-Leguízamo et al. (2017): el DOI 10.17584/rcch.2017v11i2.7350 resuelve a la revista (registrado en `fuentes.json`), pero el sitio responde con una página contra robots (no se eludió) y SciELO corta la conexión. No se leyó texto de ninguna fuente.
- Hecho:
  - `contenido/eap.json` (nuevo, validado por `revisarEap` en `scripts/lib/revisar-fincas-contenido.mjs`): título, rótulo «Valores ilustrativos», escala (1 a 10 por criterio, total 100), fincas F1, F2 y F3, diez criterios con sigla, rótulo corto y nombre, y valores por finca. Valores ilustrativos coherentes con los conectores dibujados: F1 82, F2 38, F3 81. Fuentes `leonsicard:verificar` y `cleves:verificar`; tres datos por verificar (nombres y orden de los criterios, grupos, escala).
  - `src/ui/eap.js` y estilos en `capas.css`: tabla en la columna derecha con la capa `indices_eap`; cabecera con el título y las fincas, un renglón por criterio, valor sobre un fondo del color de acento con opacidad proporcional (texto oscuro, contraste en todo el intervalo), total y pie con el rótulo de valores ilustrativos y las fuentes abreviadas (marca de pendiente).
  - `src/fincas/rotulos.js`: rótulo «F1 · EAP 82» sobre la casa de cada finca del panel.
  - Verificación: `revisar-fincas.mjs` revisa el panel en P22 (criterios, valores y totales iguales a `contenido/eap.json`, sin desborde, sin superposición con la ficha, rótulo de valores ilustrativos, un total por finca, oculto en P06); textos a 1920×1080 también en P22.
- Decisiones:
  - Nombres de los criterios redactados sin la fuente y marcados `verificar`, para tener el panel listo; el cotejo en sesión local corrige `contenido/eap.json` sin tocar el código.
  - Grupos de criterios fuera del panel hasta confirmarlos: el PLAN anotó «cinco ecosistémicos, cinco culturales» y no fue posible comprobarlo. El modelo admite el campo `grupo` en cada criterio.
  - Tres fincas en el panel, como dice la ficha de P22; F4 queda fuera.
  - Entorno personal «escenario-territorial» para este repositorio (el Default lo comparten todos los repositorios).
- Criterios de aceptación (6.b):
  - El panel EAP toma sus datos de `contenido/`: cumplido (criterios, valores y totales leídos del panel iguales a `contenido/eap.json`).
  - Cada criterio y cada valor muestra su fuente o el rótulo «valores ilustrativos»: cumplido (rótulo y fuentes al pie; localizadores pendientes marcados).
  - Texto del panel legible a 1920×1080: cumplido (267 textos en seis paradas, P22 incluida; letra mínima 24 px, contraste mínimo 6,48).
- Verificación: correcta. Cero errores de consola y cero solicitudes externas; huellas de terreno y coberturas iguales en la segunda carga y en el archivo único (996 kB); 53 llamadas de dibujo en la vista general. Panel EAP en P22 igual a `contenido/eap.json`, sin desborde ni superposición con la ficha, oculto en P06. Respaldo en imágenes (37 de 37) y vista previa regenerados.
- Pendientes:
  - Sesión local: cotejar en León-Sicard (2021, cap. 3) y Cleves-Leguízamo et al. (2017) los nombres, siglas, orden, grupos y escala de los criterios; si hay grupos, añadirlos al panel; cerrar los localizadores de `eap.json`, P05, P22, escalas y condiciones.
  - Revisión de Alejandro: valores ilustrativos de F1 a F3 y diseño del panel.
  - Pendientes heredados de la 6.a, la 5.c.c, la 5.c.b, la 5.b y la 3.b.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 7 (requiere fuentes), con el cotejo EAP en la misma sesión local.

### 2026-11-09 · Etapa 7.a. Lote, interacciones y suelo sin fuentes

- Modo continuo: propuesta anotada en la respuesta, sin espera de aprobación. Sesión en la nube, sin las fuentes locales. Verificación inicial correcta.
- División: la etapa 7 pide Gliessman et al. (2023, caps. 3, 7, 8 y 12) y Calle et al. (2022, cap. 11), ausentes en la nube. Se dividió en 7.a (todo el dibujo y la mecánica, con los rótulos en borrador y localizadores `verificar`) y 7.b (cotejo en sesión local, junto al de la 6.b). Registrado en `PLAN.md`.
- Hecho:
  - `contenido/lote.json` (nuevo, validado por `scripts/lib/revisar-lote-contenido.mjs`): especies, lotes (policultivo de 36 × 36 con una franja de maíz y fríjol y otra de cafetos con guamo y plátano; monocultivo de caña de 36 × 36), cuatro niveles con su capa, especies resaltadas y rótulos, seis interacciones (sombrío, fijación de nitrógeno, facilitación, mutualismo, complementariedad y competencia) con especie, lugar y fuente, corte de suelo (medidas, horizontes, biota, cierre) y materia orgánica (los datos de P07). El validador comprueba que los niveles sigan los pasos de P03, que cada interacción tenga su especie en el lote y que el corte mire a la cámara de P07.
  - `territorio.json`: capas `nivel_organismo`, `nivel_poblacion`, `nivel_comunidad`, `nivel_ecosistema` e `interacciones`; entidad `organismo` (cafeto del primer paso); ancla de `lote` en el centro de los dos lotes; `corte_suelo` movido al lote de caña agroecológica de F1 (0,3825; 0,46); campo `alto` para elevar un ancla (`anclas.js`, con la revisión de anclas que lo descuenta).
  - Paradas: P03 con cámara por paso y la ficha ajustada al lote (termina en el ecosistema del piedemonte, sin finca); P07 con la cámara al occidente del corte. `recorrido.js`: `camaraDe` (la cámara del paso se superpone a la de la parada), en `irA`, en los pasos y al volver del modo libre; la verificación de trayectorias recorre todos los estados.
  - `src/lote/`: `disposicion.js` (rectángulos desde la entidad, plantas en hileras con semilla, claro sin troncos alrededor del cafeto del organismo), `lote.js` (lámina de suelo de cada lote, plantas instanciadas con dos niveles de detalle, apagado por nivel con transición de 0,6 s, anillo y contornos en la superposición), `formas.js` (fríjol voluble sobre el maíz, sombreador del apagado), `suelo.js` y `perfil.js` (corte con perfil dibujado en un lienzo con semilla, caña encima, guías de trazo discontinuo y subida de 1,4 s), `rotulos.js` (rótulos de nivel, marcadores numerados, rótulos laterales del corte y paso contra superposiciones). `coberturas/unidades.js` reserva el rectángulo de los dos lotes; `coberturas/cana.js` exporta el material de la mata.
  - Interfaz: paneles de interacciones y de materia orgánica en la columna derecha (`src/ui/interacciones.js`, `src/ui/materia.js`, estilos en `src/lote/lote.css`).
  - Verificación: `scripts/lib/revisar-lote.mjs` (nuevo, en su propia carga a 1920×1080): nivel y plantas resaltadas en cada paso de P03, cámara de cada paso, distancia creciente, marcadores y panel de interacciones iguales al contenido, corte en su lugar con nueve rótulos, panel de materia orgánica igual al contenido, corte oculto en P06 y visible con la escala de suelo, rótulos sin superposición con la interfaz, vuelos del descenso y capturas `lote-niveles.jpg` y `suelo-corte.jpg`. Textos a 1920×1080 también en P03 (comunidad) y P07.
- Decisiones:
  - Lote en el piedemonte, en el ancla propuesta (60; −36 en la escena), entre la matriz de caña del plano y la ladera, libre de vías y cauces. El policultivo no pertenece a una finca tipo: el cuarto paso muestra el ecosistema del piedemonte en la cuenca, y la ficha de P03 se ajustó (GUION, sección 8, dice «finca en su cuenca»; Alejandro decide).
  - Corte de suelo en la caña agroecológica de la finca faro: el vuelo de P06 a P07 desciende de la finca a su lote y a su suelo, y los datos de materia orgánica corresponden al lugar. El bloque se extrae y queda sobre su huella (la maqueta no se corta), con el perfil en la cara que mira a la cámara; no recibe sombras (el patrón de sombra ensuciaba el dibujo).
  - Interacciones como marcadores numerados con panel en la columna derecha: seis rótulos sobre el lote se apilaban y tapaban las plantas.
  - Cámara de P07 al occidente (azimut −60), sobre el silvopastoreo de F1: 5,4 millones de triángulos frente a 6,9 con la cámara sobre la caña.
  - Barra de la caña agroecológica con la base de 0 a 2 % en tono claro y el tramo de 2 a 4 % en el color de acento; se ajusta en la 7.b si el dato es un intervalo.
- Criterios de aceptación (7.a):
  - Descenso continuo en las paradas P03, P04 y P07: cumplido (vuelos sin saltos, razón de 1,79 a 1,99 con máximo 4, entre los pasos de P03, de P03 a P04 y de P06 a P07; cámara de P03 a 24, 95, 125 y 620 unidades).
  - Cada rótulo conceptual tiene fuente en `contenido/`: cumplido en estructura (niveles, interacciones, corte y materia orgánica con clave de fuente); localizadores `verificar` para la 7.b.
- Verificación: correcta. Cero errores de consola y cero solicitudes externas; huella del terreno sin cambio (`fee3fa59`); coberturas iguales en la segunda carga y en el archivo único (la huella cambió por la reserva rectangular del lote); S0 con caña en el 85 % del plano y relictos 8, aislados 7, contiguos 0, como en la 6.b. 55 llamadas de dibujo en la vista general y 39 en liviano (antes 53 y 37: la lámina de los dos lotes). Textos a 1920×1080 en ocho paradas (366 textos): letra mínima 24 px, contraste mínimo 6,48. Respaldo en imágenes (37 de 37) y vista previa regenerados.
- Pendientes:
  - 7.b (sesión local): fig. 3.1 y texto de cada nivel; pasaje y ejemplo de especies de cada interacción (caps. 7 y 12); horizontes y biota (cap. 8); materia orgánica de El Hatico (Calle et al. 2022, cap. 11; intervalo o cambio en el tiempo); Sánchez de Prager (2018).
  - Revisión de Alejandro: ubicación y composición del lote, ficha de P03 (cuarto paso sin finca), pasos y distancias de P03, interacciones elegidas y sus textos, lugar del corte en F1, perfil dibujado y panel de materia orgánica, cámara de P07.
  - Rendimiento: medir en el MacBook Air P03 (comunidad) y P07 con la tecla R; en P07 la caña cercana de la matriz domina el conteo.
  - Pendientes heredados de la 6.b, la 6.a, la 5.c.c, la 5.c.b, la 5.b y la 3.b.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 8 (procesos supraprediales). Sesión local pendiente para los cotejos de la 6.b y la 7.b.

### 2026-11-09 · Cotejos de las etapas 6.b y 7.b

- A pedido de Alejandro, los dos cotejos en una sesión y un solo commit, en la nube, con la carpeta `TC` subida a Google Drive (conector de Drive; sin `/add-dir`). Verificación inicial omitida: el árbol estaba limpio en el commit de la 7.a, con la verificación completa correcta.
- Fuentes leídas (versión de texto de la carpeta, convertida y buscada con `rg`): León-Sicard (2021), caps. 1 a 3 (`Transition`, sin números de página); Gliessman et al. (2023), caps. 3, 7, 8 y 12 (`Agroecologia_Grafo`); Calle et al. (2022), cap. 11 (`Transition`).
- Hecho, 6.b (`contenido/eap.json`, `src/ui/eap.js`):
  - Escala de cada criterio de 0 a 10 (no de 1 a 10) y total de 100 (cap. 3).
  - Orden de la ecuación del cap. 3: CEEP, ECE, ECI, DCE, DCI, US, PMa y PMg, PRC, CON y CA (antes ECI y DCE iban cambiados).
  - Tres criterios mal redactados en la 6.b: «Manejo de arvenses» pasa a «Prácticas de manejo» (PMa y PMg; las arvenses están dentro de ellas), «Otras prácticas de manejo» a «Prácticas de conservación» (PRC) y «Percepción y conciencia» a «Percepción, conciencia y conocimiento» (CON). Los valores ilustrativos se trasladaron sin cambio: totales F1 82, F2 38, F3 81.
  - Grupos del cap. 2, tabla 1: cinco indicadores ecosistémicos (CEEP, ECE, ECI, DCE y DCI) y cinco culturales (US, PMa y PMg, PRC, CON y CA). El panel los muestra con encabezado; el validador exige el orden por grupo y la verificación compara los encabezados con el contenido.
  - P05: ficha con los dos grupos, notas con las siglas, localizadores cerrados (salvo Cleves). Escalas de finca y de vereda (cap. 1, agroecosistema mayor y matriz de agroecosistemas; cap. 2) y C9 (cap. 2) con localizador.
- Hecho, 7.b (`contenido/lote.json`, P03, P07, `src/lote/lote.js`):
  - Niveles según la fig. 3.1 de Gliessman et al. (2023): planta individual del cultivo; monocultivo de la planta cultivada (población); policultivo de plantas intercaladas con otros organismos (comunidad); la finca en el contexto de su cuenca (ecosistema). Por eso los dos lotes forman ahora una finca: el paso del ecosistema dibuja su lindero (trazo `lote-finca`) y la ficha de P03 vuelve a terminar «en la finca dentro de su cuenca», como el GUION. Propiedades emergentes en las notas de P03 (p. 38).
  - Interacciones con página: sombrío como modificación del microclima por especies altas (pp. 172 y 174); fijación de nitrógeno, «el fríjol asociado al maíz forma más nódulos» (p. 180); facilitación, «exudados del fríjol movilizan fósforo para el maíz» (pp. 173 y 180), en lugar de «el maíz sostiene al fríjol», que no está en la fuente; mutualismo rizobio y leguminosa (p. 173), con el marcador en el guamo; complementariedad, raíces en distintas capas y ciclos distintos (p. 173); competencia intraespecífica en el monocultivo (cap. 7, p. 98).
  - Corte de suelo: horizontes O, A, B y C (p. 109); raíces como macroflora, hifas de hongos de la microflora, macrofauna de lombrices y artrópodos, materia orgánica como residuos en distintos grados de descomposición (pp. 113 y 114).
  - Materia orgánica (Calle et al. 2022, §11.4.2): en la caña agroecológica de El Hatico pasó de 2 % en 1994 a 4 % (es un cambio en el tiempo; la barra conserva la base de 1994 en tono claro). El mismo pasaje da 4,2 % para el bosque de referencia; el GUION y la ficha anterior decían 4,3 %, valor del §11.3.2 en el contexto de los potreros. Panel y ficha de P07 con 4,2 %. Notas de P07 con el dato de macroinvertebrados (15,3 veces más biomasa en la estación húmeda; §11.4.2, con base en Pardo 2009).
- Decisiones:
  - Siglas de los criterios 8 y 9: las de la ecuación del cap. 3 (PRC, CON); la tabla 1 del cap. 2 usa PC y PCC. Anotado en `eap.json`.
  - La escala de interpretación del índice (diez categorías, cap. 3) no se muestra en el panel.
  - Cleves-Leguízamo et al. (2017) sale de las fuentes del panel EAP (los criterios vienen de León-Sicard); su localizador sigue pendiente en P05 y en la escala de finca.
  - El cafeto con guamo y plátano sigue como ejemplo de dibujo; el maíz con fríjol sigue los mecanismos del policultivo maíz, fríjol y calabaza (p. 180).
- Criterios de aceptación:
  - 6.b: criterios, grupos y escala del panel iguales a la fuente: cumplido.
  - 7.b: sin localizadores `verificar` en `lote.json`, P03 y P07, salvo Sánchez de Prager (2018): cumplido. Rótulos iguales al término de la fuente: cumplido.
- Verificación: correcta. Cero errores de consola y cero solicitudes externas. Panel EAP en P22 igual a `contenido/eap.json` con sus dos encabezados de grupo, sin desborde ni superposición con la ficha. P03: cuatro pasos correctos, contorno de los lotes en la comunidad y lindero de la finca en el ecosistema; P07 con «de 2 % (1994) a 4 %» y «4,2 %». Textos a 1920×1080 en ocho paradas (366 textos): letra mínima 24 px, contraste mínimo 6,48. 55 llamadas en la vista general y 39 en liviano. Pendientes de fuente: de 79 localizadores y 27 datos a 66 y 17. Respaldo en imágenes (37 de 37, contenido igual al de la generación) y vista previa regenerados.
- Pendientes:
  - Cleves-Leguízamo et al. (2017) y Sánchez de Prager (2018): conseguirlos o retirarlos.
  - Revisión de Alejandro: bosque de referencia 4,2 % frente al 4,3 % del GUION; finca del lote sin casa ni familia (se puede añadir); nueva facilitación; fichas P03, P05 y P07.
  - Pendientes heredados de la 7.a, la 6.a, la 5.c.c, la 5.c.b, la 5.b y la 3.b.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 8 (procesos supraprediales), en la nube con la carpeta de Drive.

### 2026-11-10 · Auditoría de avance, HTML de salida y rendimiento

- Pedido de Alejandro: auditar planes, documentación y formato HTML, y buscar ahorro de tarjeta gráfica, sin intervenir el código. Después pidió dejar las recomendaciones en la documentación para que otra sesión las ejecute. Sesión sin cambios de código; `npm run verificar` no se corrió (sin cambios desde `97baa57`).
- Mediciones (versión compilada, 1600×900, S0; `renderer.info` y recuento por malla):
  - Triángulos por cuadro, con todas las pasadas: P01 1,93 M; P06 3,71 M; P03 (comunidad) 5,30 M; P07 5,42 M; liviano 0,9 M.
  - Caña cercana: 1,5 a 2,3 M (mata detallada de 430 triángulos, hasta 4.500; mata simple de 66, hasta 26.000).
  - Pasada de sombra: 0,7 a 1,5 M por cuadro, aunque la sombra no cambia con la cámara quieta.
  - Vegetación del mapa entero en cada cuadro (mallas con `frustumCulled = false`): 0,8 a 1,2 M aun en primeros planos.
  - Suavizado duplicado: lienzo con `antialias` y destino del posproceso con MSAA ×4, a relación de píxeles 2. Ciclo de dibujo a 60 cuadros por segundo sin tope.
  - Carga: 1,8 s de JavaScript (0,3 s en `hidrografia.js`); el resto de los 12 a 17 s de la verificación es la compilación de sombreadores por software. Archivo único de 1,03 MB con 139 kB de tipografías.
  - Tiempo por cuadro con render por software (solo comparativo): completo 2,2 a 5,0 s; sin oclusión ni miniatura, 5 a 20 % menos; liviano 0,6 a 1,0 s. El costo sigue a los triángulos.
- Hecho (documentación):
  - `PLAN.md`: etapas 7.c (sombra fija, descarte por zonas, tope de cuadros, suavizado, calidad adaptable en tres niveles, aviso de carga, rótulos) y 7.d (caña y material mate, con aprobación visual), con línea base, archivos y criterios; presupuesto gráfico para las capas nuevas en los principios; nota en la etapa 13; O4 ampliada (GitHub Pages) y O6 nueva (juego de encargos); ritmo en «Uso de Claude Code».
  - `CLAUDE.md`: fuentes por Google Drive en sesiones en la nube.
  - `BITACORA.md`: «Estado actual» resumido (de 1.860 a unas 700 palabras; el detalle sigue en cada entrada).
- Hallazgos de avance: 7 de 14 etapas; 20 de 26 paradas sin dibujo propio (ver «Estado actual»). El trabajo de las etapas 5.c.a a 5.c.c dio realismo y concentró el costo gráfico; lo que falta pesa poco en gráfica y mucho en la clase.
- Consultas respondidas: publicada en GitHub Pages, la maqueta se dibuja igual en el equipo de cada visitante (Pages solo sirve los archivos), por eso la calidad adaptable de la 7.c es condición para el uso en clase; un juego en línea necesitaría servidor.
- Decisiones: las correcciones las ejecuta otra sesión, etapa por etapa. No se editó `GUION.md` (lo edita Alejandro).
- Pendientes: los de «Decisiones pendientes de Alejandro» en «Estado actual». `GUION.md`: 4,3 % en P07 y posición de F3.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 7.c.

### 2026-11-13 · Etapa 7.c.a. Rendimiento sin cambio visible

- División: la etapa 7.c se partió como prevé `PLAN.md`. 7.c.a (esta sesión): puntos 1 a 4 y la tabla de triángulos del punto 8. 7.c.b: puntos 5 a 7 (calidad adaptable, aviso de carga, rótulos del lote) y el resto del punto 8.
- Hecho:
  - Sombra fija: `shadowMap.autoUpdate = false`; el mapa se recalcula a pedido. `src/escena/pedidos.js` (nuevo) reúne los avisos `pedirSombra()` y `pedirCuadro()`; avisan la transición de escenario, el cambio de nivel de detalle, el modo liviano, la subida del corte de suelo y el nivel de detalle del lote.
  - Descarte por zonas: en cada malla de vegetación van primero los puestos de las celdas dentro del encuadre y la pasada principal dibuja solo esos; la pasada de sombra dibuja todos (`onBeforeShadow`), de modo que la sombra de un árbol fuera del encuadre sigue cayendo dentro. Durante los vuelos el encuadre va ampliado en una celda y solo se reordena si falta una celda; con la cámara quieta queda exacto.
  - Caña cercana: con la cámara quieta se dibujan solo las matas que tocan el encuadre; el cupo y el radio de la tapa hundida se cuentan igual que antes. No estaba en el plan y fue lo que llevó P07 bajo su límite (de 3,52 a 2,64 M).
  - Nivel de detalle, encuadre y matas se miden antes del dibujo (`coberturas.cuadro`), ya no en `onBeforeRender`: los arreglos de instancias suben a la tarjeta en el mismo cuadro.
  - Tope de cuadros: `src/escena/ritmo.js` (nuevo). 60 cuadros por segundo con la cámara en movimiento, un pedido o un cambio del estado; 30 con la cámara quieta y viento (`#cps=` lo ajusta, de 5 a 120); con la cámara quieta y sin viento, un cuadro de seguridad por segundo. Con el medidor visible (tecla R) no hay tope.
  - Suavizado: relación de píxeles máxima de 1,5 y MSAA ×2 con relación de 1,5 o más (×4 por debajo).
  - Verificación: `scripts/lib/revisar-rendimiento.mjs` (nuevo) añade al informe la tabla de triángulos por vista con su límite, la comparación de la sombra fija con la recalculada y el ritmo en reposo. Los cuadros por segundo del informe cuentan cuadros dibujados, con el medidor visible. La huella de la vegetación usa el estado de cada puesto y ya no depende del encuadre.
- Cifras (triángulos por cuadro con la cámara quieta, 1600×900, S0; antes → ahora): P01 1,93 → 1,25 M; P06 3,71 → 1,92 M; P03 (comunidad) 5,30 → 1,51 M; P07 5,42 → 2,64 M. Llamadas: 55 → 39; 84 → 48; 88 → 39; 99 → 63. El primer cuadro tras un salto de cámara sigue dibujando todo (sombra incluida).
- Decisiones:
  - El lienzo conserva `antialias` (desviación del punto 4): los trazos de la superposición y el modo liviano se dibujan directo en él y quedarían dentados.
  - El modo libre no lleva tope propio: la cámara en movimiento pasa a 60 cuadros por segundo al instante y vuelve a 30 al detenerse.
  - En pantallas de 144 Hz el tope de movimiento queda en 72 (un cuadro de cada dos).
- Hallazgo: las capturas de la verificación y del respaldo se toman en el primer cuadro tras el salto de cámara. El código anterior subía las matas de caña un cuadro tarde, así que las capturas versionadas de las vistas con caña cercana (P03 a P08 y P23 a P25, entre otras) mostraban la caña cercana sin matas, distinta de la que se ve en uso. Ahora el primer cuadro ya es el definitivo. Por eso cambian esas capturas en `verificacion/capturas/` y 13 imágenes de `respaldo/` (regenerado).
- Criterios de aceptación:
  - Capturas sin diferencia: cumplido. P01, P06, P03 (comunidad) y P07 son idénticas píxel a píxel a las de `97baa57` en estado estable (tres cuadros tras el salto), y el primer cuadro nuevo es idéntico a ese estado estable (relación de píxeles 1).
  - Triángulos por vista: cumplido (límites 1,3; 2,8; 3,0 y 3,5 M).
  - Calidad en el hash y detección: pendiente (7.c.b).
  - Cifras de Alejandro con la tecla R: pendiente.
- Verificación: `npm run verificar` correcto dos veces (línea base sobre `97baa57` y versión final; unos 18 minutos cada una). Cero errores de consola y cero solicitudes externas. Sombra fija igual a la recalculada en las cuatro vistas. Con la cámara quieta y el viento detenido, 2 cuadros dibujados en 5,4 s.
- Pendientes:
  - Alejandro: cuadros por segundo con la tecla R en P01, P06, P03 y P07 en el MacBook Air; revisar el suavizado (relación de píxeles 1,5) a tamaño real.
  - 7.c.b: la tecla R mide sin tope, pero el indicador no dice el tope vigente; añadirlo al medidor junto con la calidad.
  - Teselas (0,21 M) y terreno (0,24 M) se dibujan completos en todas las vistas; el lote de la etapa 7 se dibuja en detalle en P07 (etapa 7.d, punto 4).
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 7.c.b.

### 2026-11-14 · Etapa 7.c.b. Calidad adaptable, aviso de carga y rótulos del lote

- Hecho:
  - Calidad en el estado: la clave `calidad` (`alta`, `media`, `liviana`) reemplaza a `liviano`; `src/calidad.js` (nuevo) reúne los niveles y sus nombres. Media: sin oclusión ni miniatura, relación de píxeles 1 y la mitad del cupo y del radio de la caña cercana; conserva sombras, viento y vegetación completa. Liviana: la anterior de la tecla V. La tecla V recorre alta, media y liviana.
  - Hash: `#calidad=` fija el nivel y se escribe cuando cambia (tecla V, presentador o detección); `#deteccion=` cambia el umbral de la detección (0 la apaga).
  - Detección al arrancar (`src/escena/deteccion.js`, nuevo): tras `escenario:listo` descarta 10 cuadros, mide 60 sin tope y baja un nivel si el promedio queda bajo 30 cuadros por segundo, con el aviso «Calidad media. Tecla V para cambiarla». Una sola vez. Se cancela si la calidad cambia a mano, no corre con `#calidad=` en el hash y empieza de nuevo si la pestaña se oculta.
  - Indicador de momento («Calidad media» o «Calidad liviana»), medidor (tercera línea con la calidad y el tope que rige sin el medidor) y vista del presentador (botón «Calidad alta / media / liviana», tecla V y barra de estado).
  - Aviso «Cargando…» en `index.html`, con estilo en línea; `src/main.js` cede dos cuadros antes de generar la escena y lo oculta en `escenario:listo` o al fallar WebGL.
  - Rótulos del lote y del corte (`src/lote/rotulos.js`): la medida de cada rótulo se lee una vez y solo se recolocan cuando cambian la cámara, la ventana, el corte o los rótulos activos.
  - Verificación: `scripts/lib/revisar-calidad.mjs` e `informe-calidad.mjs` (nuevos) añaden la sección «Calidad» del informe. Las revisiones que usaban la tecla V llegan a la calidad liviana con un auxiliar común (`fijarCalidad`).
- Cifras (triángulos por cuadro con la cámara quieta, 1600×900, S0; alta, media y liviana): P01 1,25; 1,25 y 0,89 M. P06 1,92; 0,70 y 0,57 M. P03 (comunidad) 1,51; 1,45 y 0,58 M. P07 2,64; 2,22 y 0,70 M. Matas de caña del cupo en P06: 23.119 en alta y 899 en media.
- Decisiones:
  - La detección baja un solo nivel (de alta a media), como dice `PLAN.md`. Un equipo que tampoco rinda en media se pasa a liviana con la tecla V.
  - La medida de la detección tiene límite de tiempo (2 s de calentamiento y 4 s de medida), para que un equipo muy lento no espere 70 cuadros.
  - En la verificación automática y con `#captura=1` la detección queda inactiva, salvo `#deteccion=` explícito: sin tarjeta gráfica bajaría siempre.
  - La imagen se compara con la huella del lienzo, sin la interfaz (ver el hallazgo).
- Hallazgos:
  - Entre dos corridas con el mismo código, algunas capturas de parada difieren en pocos píxeles del número de un botón de la botonera (suavizado del texto; diferencia máxima de 3 niveles por canal en una caja de 16×8 píxeles). En la corrida de base cambiaron P24 a P26 y en la final P08. La escena es idéntica; afecta solo a las capturas versionadas.
  - En este entorno una captura de página puede tardar más de 10 s con el dibujo en marcha, más que los 8 s del aviso. La revisión lee el aviso del DOM.
- Criterios de aceptación:
  - Capturas en calidad alta sin diferencia: cumplido. De 48 capturas, 46 son idénticas byte a byte a las de base (entre ellas P01, P03, P06 y P07); cambian `presentador.png` (botón nuevo) y `P08.jpg` (hallazgo anterior).
  - Calidad en el hash y tras la recarga; detección con umbral forzado: cumplido (baja a media una vez, avisa y la recarga conserva el nivel sin volver a medir; con umbral mínimo no baja; la tecla V la cancela).
  - `revisar-lote.mjs` y `revisar-luz.mjs`: pasan.
  - Cifras de Alejandro con la tecla R: pendiente.
- Verificación: `npm run verificar` correcto dos veces (base sobre `d44d60e` y versión final; unos 20 minutos la final). Cero errores de consola y cero solicitudes externas. Rótulos: 0 recolocaciones en 15 cuadros con la cámara quieta. Pantalla densa: relación de píxeles 1,5 en alta y 1 en media y liviana.
- Pendientes:
  - Alejandro: cuadros por segundo con la tecla R en P01, P06, P03 y P07 en el MacBook Air; abrir el escenario en el equipo antiguo sin `#calidad=` y anotar si baja a media y cómo corre en media y en liviana.
  - Alejandro: aspecto de la calidad media en P06 (lotes de caña sin matas más allá de la mitad del radio).
  - Etapa 13: ajustar el umbral de la detección compartiendo pantalla.
  - `npm run respaldo` no se regeneró: las imágenes de las paradas no cambian.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 7.d.

### 2026-11-14 · Etapa 7.d. Caña y materiales con aprobación visual

- Estado: cerrada. Propuesta entregada con cuatro láminas de antes y después (enviadas en la conversación, sin versionar) y aprobada por Alejandro el mismo día: mata nueva y material mate.
- Hecho:
  - Mata detallada (`src/coberturas/mata.js`): de 430 a 236 triángulos. Mismos 7 tallos y 28 hojas en arco de 3 tramos; la hoja es una cinta de dos vértices por tramo (`hoja()` de `formas.js`, opción `cinta`), un quinto más ancha que la plegada, y el tallo tiene 4 caras.
  - Mata lejana: de 66 a 30 triángulos (tallos en listón plano y 6 hojas en cinta de 2 tramos). `CUPO`, `UMBRAL_CANA` y `UMBRAL_DETALLE` no cambian.
  - Lote de la etapa 7 (`src/lote/lote.js`): `CERCA` baja de 280 a 180. Los pasos de P03 que usan el nivel cercano están a 125 o menos; P07, a 237, pasa al nivel lejano.
  - Material mate (`src/escena/material.js`, nuevo): `MeshLambertMaterial` en la vegetación, la caña, el lote y las teselas, con un interruptor (`MATE`). El agua, el terreno, las vías y las casas conservan su material.
  - Verificación: el informe anota los triángulos de cada forma de mata, con un máximo de 240 y 36 (`scripts/lib/revisar-vegetacion.mjs`).
- Cifras (triángulos por cuadro con la cámara quieta, 1600×900, S0; antes → ahora): P06 1,92 → 1,24 M; P07 2,64 → 1,84 M; P03 (comunidad) 1,51 → 1,22 M; caña a 70 unidades 2,23 → 1,51 M; caña a 30 unidades 1,46 → 1,29 M. P01 no cambia (1,25 M). Caña cercana en P07 con el cupo completo: 1,11 M.
- Material mate frente al estándar (misma geometría, seis vistas): diferencia media por canal de 0,4 a 0,9 niveles de 255 en rojo y verde y de 1,4 a 2,2 en azul; máximo en un píxel, 19. Tiempo de dibujo sin tarjeta gráfica (una medida, indicativa): P07 4,5 s antes, 3,5 s con la geometría nueva y 3,0 s con el material mate; P06 3,1; 2,2 y 2,0 s.
- Lo que se nota: en P06 y P07, nada apreciable. A 70 unidades, las matas de primer plano algo menos frondosas y el cañaduzal del fondo un poco más liso. A 30 unidades, la hoja en cinta se lee más plana que la plegada.
- Decisiones (aprobadas por Alejandro): hoja en cinta en todas las hojas (la alternativa era el pliegue en las 7 hojas centrales, 264 triángulos); material mate adoptado.
- Criterios de aceptación:
  - Mosaico de antes y después aprobado por Alejandro: cumplido.
  - Caña cercana en P07 de 1,2 M o menos: cumplido (1,11 M).
- Verificación: `npm run verificar` correcto tres veces (base sobre `deb8fe1`, propuesta y cierre con el respaldo regenerado). Cero errores de consola y cero solicitudes externas. Cambian casi todas las capturas versionadas y las 37 imágenes del respaldo (`npm run respaldo`), por el material mate.
- Pendientes:
  - Alejandro: cuadros por segundo con la tecla R en P06, P03 y P07 con esta versión (el medidor debe mostrar tres líneas).
  - Calidad media de la 7.c.b: sigue pendiente la decisión sobre el reparto de la caña cercana.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 8.

### 2026-11-15 · Etapa 8.a. Sistema de flujos, agua y sedimentos, nutrientes y semillas

- Estado: cerrada. La etapa 8 se dividió en 8.a y 8.b por su tamaño, con aprobación de Alejandro al inicio de la sesión (reparto en `PLAN.md`).
- Hecho:
  - Sistema de flujos (`src/flujos/`): rutas sobre el relieve, en arco y por la pendiente (`curvas.js`); nubes de partículas en `THREE.Points` con sombreador propio, forma y halo por flujo (`particulas.js`, `estilo.js`); reloj propio, capas encendidas por el estado y media cantidad de partículas en la calidad liviana (`flujos.js`); rótulos en escena (`rotulos.js`). Los trazos reutilizan `crearTrazo`, con `fijarPuntos()` para arcos en 3D (`src/escena/lineas.js`).
  - P09, agua y sedimentos (`agua.js`): agua por los seis cauces hasta el río Cauca y 40 rutas de escorrentía desde la ladera y el piedemonte hasta el cauce más cercano. Cada ruta toma la clase de la cobertura de su origen en el escenario actual; el sedimento sigue por el cauce, que carga más aguas abajo. Rutas con sedimento: S0 28, S1 28, S2 23 y S3 9.
  - P10, nutrientes (`nutrientes.js`): 12 arcos de las fincas tipo y de ocho parcelas propuestas hacia la ciudad, con el rótulo «Sin retorno». En S3, 12 arcos de retorno, su entrada en la leyenda y el rótulo «Flujos de nutrientes con retorno».
  - P11, semillas (`semillas.js`): ocho familias custodias (F2, F3, cuatro de vereda y dos del resguardo) y once enlaces con partículas en ambos sentidos. Dos enlaces cruzan el límite departamental y tres unen la ladera con el resguardo.
  - Leyenda de flujos en la columna derecha (`src/ui/flujos.js`), con color, forma y rótulo de cada flujo activo.
  - Contenido: `contenido/procesos.json` (nuevo, `borrador`), validado por `scripts/lib/revisar-procesos-contenido.mjs`. Lectura de la cobertura de un punto por escenario en `src/coberturas/coberturas.js` (`tipoEn`).
  - Verificación: `scripts/lib/revisar-procesos.mjs` y sección «Procesos supraprediales» del informe, con cuatro capturas (`flujos-P09`, `flujos-P10`, `flujos-P10-S3` y `flujos-P11`).
- Presupuesto gráfico (triángulos y llamadas de dibujo que suma cada capa al cuadro, 1600×900): P09 11.832 y 6, con 1.058 partículas; P10 4.032 y 4, con 82 partículas (164 en S3); P11 3.696 y 4, con 56 partículas. Tope por capa: 50.000 triángulos.
- Decisiones:
  - Partículas calculadas en CPU y dibujadas como puntos, sin triángulos; los trazos bajo ellas son los únicos triángulos de cada capa.
  - La escorrentía combina la pendiente con el rumbo al cauce más cercano, porque el descenso puro se detenía en los resaltos del relieve (26 de 48 rutas llegaban a un cauce).
  - El agua clara de la escorrentía termina en el cauce; solo el sedimento continúa aguas abajo, para que la carga del río se lea sin saturar la imagen.
  - Reloj quieto en la verificación automática y con `#captura=1` (capturas idénticas en cada carga). Fuera de la calidad alta los flujos piden cuadro a 30 por segundo.
  - Rótulos de nutrientes y del resguardo debajo de su punto (`lado: abajo`), para no tapar los arcos ni los nodos.
- Criterios de aceptación (los de la etapa 8 se cierran en la 8.b):
  - Paradas P09, P10 y P11 con dibujo propio: cumplido. P07 ya estaba completa (etapa 7). P08, el paso de ladera de P09 y P12: pendientes para la 8.b.
  - La biota del suelo aparece como proceso que cierra en la finca: cumplido desde la etapa 7 (rótulo «Cierra en la finca» en P07); falta su fila en el panel de P12.
  - 50 cuadros por segundo o más con los flujos activos: pendiente de la medida de Alejandro (la nube no tiene tarjeta gráfica). Las capas quedan muy por debajo del presupuesto.
- Verificación: `npm run verificar` correcto dos veces (base sobre `d2c4993` y cierre). Cero errores de consola y cero solicitudes externas. Cambian las capturas de P09, P10 y P11 y sus tres imágenes del respaldo (`npm run respaldo`). Prueba aparte, sin modo de automatización: el reloj avanza en P09, queda quieto en P01 y la calidad liviana deja 526 partículas de 1.058.
- Pendientes:
  - Alejandro: revisar las decisiones de contenido de `contenido/procesos.json` (clases de escorrentía, custodios y enlaces, orígenes de nutrientes, retorno solo en S3) y la cámara de P10.
  - Alejandro: cuadros por segundo con la tecla R en P09, P10 y P11.
  - Cotejo de fuentes de P09 y P10 (Gliessman, caps. 8 y 18; López-García y González de Molina 2021, §4): etapa 8.b. Queda un dato por verificar nuevo (pasajes sobre cobertura arbórea, escorrentía y sedimentos).
  - Algunas rutas de escorrentía del piedemonte recorren un tramo largo del plano antes de llegar al cauce; valorar limitarlas a la ladera.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 8.b.

### 2026-11-15 · Etapa 8.b. Radios, prácticas de conservación y síntesis

- Estado: cerrada. Plan aprobado por Alejandro al inicio de la sesión.
- Hecho:
  - P08, radios de control biológico y polinización (`src/flujos/radios.js`, `parches.js`): los parches de hábitat son los grupos de teselas contiguas de bosque seco del escenario actual a 330 unidades o menos de la finca faro (siete en S0, ocho en S3; el más cercano es el bosque de la finca faro). De cada parche sale un radio ilustrativo por clase: anillo sobre el relieve, disco translúcido y partículas. Enemigos naturales: radio de 70 unidades y rutas radiales de ida y regreso. Polinizadores: radio de 125, lazos de forrajeo y recorrido del corredor ripario. El radio del bosque de la finca faro sale del lindero y alcanza el predio cañero F4. Parada en dos pasos («Control biológico» y «Polinización»).
  - P09, paso de ladera (`src/flujos/practicas.js`): curvas de nivel calculadas sobre el relieve de la finca F3, cada 2 unidades de altura. Curvas a nivel en café y plátano, barreras vivas en una de cada tres curvas (trazo grueso y puntos fijos), terrazas en la huerta y agua que baja por la pendiente y se detiene en cada barrera. Capa nueva `practicas_conservacion` y cámara propia del paso sobre F3.
  - P12, panel de escala mínima (`src/ui/escala-minima.js`): una fila por proceso de `contenido/escalas.json`, con regleta de las siete escalas y el número de la botonera en la escala mínima. Las seis filas tienen el mismo alto y peso; la biota del suelo es una más. La leyenda de coberturas se oculta con el panel y en el paso de ladera (`ocultar_con_capas` en `contenido/territorio.json`).
  - Sistema de flujos: un módulo puede entregar varias capas (`flujos.js`); la leyenda admite entradas solo de trazo y una nota por capa («Radios ilustrativos», «Disposición ilustrativa»).
  - Cotejo de fuentes (carpeta «TC» de Drive, con `rg` sobre el texto): Gliessman et al. (2023), cap. 14, pp. 209 y 210 (control biológico por conservación, hábitat no cultivado cercano, presa alternativa y refugio); cap. 18, pp. 277 a 280 (corredor ripario, terrazas de ladera de Tlaxcala, bordes como hábitat de enemigos naturales, franjas que retienen sedimentos, parches como refugio y corredores entre parches); cap. 8, pp. 114, 115 y 123 (infiltración según pendiente y cobertura vegetal; terrazas, zanjas y bermas en contorno; cobertura que protege de la erosión). Calle et al. (2022), §11.6, confirma los enemigos naturales documentados en la finca faro. López-García y González de Molina (2021), §4, sostiene la brecha metabólica entre producción y consumo. Localizadores anotados en P08, P09, `procesos.json` y `escalas.json`.
  - Verificación: `scripts/lib/revisar-sintesis.mjs` (sección «Radios, prácticas de conservación y síntesis» del informe, con tres capturas: `flujos-P08`, `flujos-P09-ladera` y `sintesis-P12`) y reglas de los bloques `radios` y `practicas` en `revisar-procesos-contenido.mjs`.
- Presupuesto gráfico (triángulos y llamadas de dibujo que suma cada capa, 1600×900): radios de enemigos naturales 8.512 y 4, con 84 partículas; radios de polinizadores 8.512 y 4, con 266 partículas; prácticas de conservación 3.300 y 8, con 40 partículas. Tope por capa: 50.000 triángulos.
- Decisiones:
  - Parches detectados en la cobertura (sin posiciones fijas en el contenido): los radios siguen el escenario sin trabajo adicional. El ancla `relictos` cae sobre caña en S0 y no sirve de parche.
  - El radio se mide desde el borde del círculo de igual área que el parche. Los anillos no se trazan sobre el borde del bloque.
  - Prácticas dibujadas con trazos y puntos, sin modificar el relieve ni añadir geometría: las terrazas son un trazo ancho de color tierra.
  - La regleta del panel muestra solo el número de la escala mínima, con el tamaño del texto; las demás escalas son casillas sin número, para respetar el tamaño mínimo de letra.
  - Las fichas de P08 a P10 no cambian de texto. Lo que el cotejo no sostiene queda en `verificar`.
- Criterios de aceptación:
  - Paradas P07 a P12 completas: cumplido.
  - La biota del suelo aparece como proceso que cierra en la finca: cumplido (rótulo de P07 y fila propia en el panel de P12).
  - 50 cuadros por segundo o más con los flujos activos: pendiente de la medida de Alejandro (la nube no tiene tarjeta gráfica).
  - Presupuesto gráfico de cada capa nueva bajo 50.000 triángulos: cumplido.
- Verificación: `npm run verificar` correcto al inicio (línea base sobre `2cefc0c`) y al cierre. Cero errores de consola y cero solicitudes externas. El recorrido pasa de 37 a 39 estados; `npm run respaldo` regenerado con 39 imágenes.
- Pendientes:
  - Alejandro: revisar las decisiones de dibujo de la 8.b (radios, cobertura de hábitat, pasos de P08, prácticas por uso en F3, título del panel) y las de la 8.a, que siguen sin anotar (clases de escorrentía, custodios y enlaces, orígenes de nutrientes, retorno solo en S3, cámara de P10).
  - Alejandro: cuadros por segundo con la tecla R en P08 a P11.
  - Dato por verificar nuevo en P08: rangos de forrajeo y anidación de los polinizadores que exceden el predio. Gliessman (caps. 14 y 18) solo nombra la polinización como servicio ecosistémico y el hábitat de polinizadores.
  - Dato por verificar nuevo en P10: la mención del nitrógeno y el fósforo no figura en López-García y González de Molina (2021, §4); cotejar con Padró et al.
  - P09: la cuenca como unidad hidrológica y las barreras vivas no aparecen de forma literal en Gliessman (caps. 8 y 18); el dato por verificar se redujo a eso. En `procesos.json`, el reparto de coberturas en dos clases de escorrentía es una decisión de dibujo sin pasaje que la sostenga.
  - En el segundo paso de P08 conviven catorce círculos (siete parches, dos radios); valorar menos parches (`maximo`) o un radio menor si la imagen resulta cargada.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 9.

### 2026-11-15 · Etapa 9.a. Mercados, red, polígono del territorio y límites

- Estado: cerrada. Plan aprobado por Alejandro al inicio de la sesión, con la división de la etapa 9 en 9.a y 9.b (registrada en `PLAN.md`).
- Hecho:
  - Sistema de la red de actores (`src/actores/actores.js`): capas quietas en la superposición, con la misma forma de capa que los flujos; se encienden con su capa del estado y se arman para el escenario actual. Sin reloj ni dibujo continuo.
  - Mercados (`mercados.js`, capa `mercados`): un marcador cuadrado sobre cada cabecera con mercado. Siete en S0 y S1; nueve en S2 y S3, con las dos cabeceras del sur.
  - Enlaces por tipo de relación (`enlaces.js`): comercio (capa `red_mercados`, trazo grueso dorado con cuentas redondas) y garantía (capa `spg`, trazo verde agua con rombos), en arco, con los nodos de familias productoras y la universidad como aliado externo. Los enlaces existen solo en S2 y S3: en S0 la capa no dibuja nada aunque se encienda.
  - Polígono del territorio de la red (`poligono.js`, capa `poligono_red`): envolvente convexa de los mercados y las familias del escenario, con margen, contorno grueso y relleno translúcido sobre el relieve. Sin coordenadas fijas: lo trazan sus nodos.
  - Límites administrativos (`limites.js`, capa nueva `limites_administrativos`): límite departamental resaltado en guiones, con los rótulos «Valle del Cauca» y «Cauca», y límites municipales esquemáticos (una celda por cabecera a cada lado del límite departamental).
  - Leyenda «Red» y rótulos: `src/ui/flujos.js` recibe la leyenda y el estilo por parámetro; `src/flujos/rotulos.js` se usa sin cambios.
  - Contenido: bloque `red` en `contenido/actores.json` (leyenda, nodos, mercados, relaciones, polígono, límites), en `borrador`. P18 y P19 suman `limites_administrativos`; P20 suma `mercados` y `limites_administrativos`. La leyenda de coberturas se oculta con `red_mercados`. Fichas sin cambio.
  - Verificación: `scripts/lib/revisar-actores.mjs` (sección «Actores y red» del informe, capturas `actores-P18` y `actores-P20`) y `scripts/lib/revisar-actores-contenido.mjs` en `npm run validar`.
- Presupuesto gráfico (triángulos y llamadas de dibujo que suma cada capa, 1600×900): límites administrativos 14.280 y 4; polígono de la red 18.942 y 4; enlaces de comercio 7.728 y 4; enlaces de garantía 3.024 y 5; mercados 0 y 1. Tope por capa: 50.000 triángulos.
- Decisiones:
  - Los mercados quedan aislados en S0 por dato (escenarios de las relaciones y del polígono), sin depender de las capas de la parada. La validación rechaza enlaces o polígono en S0 y S1.
  - Los tres tipos de relación restantes del plan (conocimiento, semillas, gobernanza) quedan declarados en el contenido con la marca «pendiente» y sin pares, para la 9.b.
  - P20 con cinco rótulos: se retiraron el de la red y el del SPG, que tapaban los enlaces; la leyenda nombra cada elemento.
  - El límite departamental del terreno (trazo gris) no cambia; la capa nueva lo repite resaltado sobre el mismo trazo (`ondaLimite` en `src/terreno/limite.js`).
  - `scripts/verificar.mjs` sigue en 300 líneas: la revisión nueva corre en la página de los flujos (`revisarFlujos`).
- Criterios de aceptación:
  - Siete mercados aislados en S0 y en red en S2: cumplido (siete mercados y cero enlaces en S0, también con las capas de la red forzadas; nueve mercados en una sola red en S2, con dos enlaces de comercio que cruzan el límite departamental).
  - El polígono de la red cruza el límite departamental: cumplido (16 nodos al norte y 6 al sur; dos cruces del contorno).
  - Rótulos legibles con siete visibles como máximo: cumplido en P18 (tres) y P20 (cinco); P13 y P21 quedan para la 9.b.
  - Presupuesto gráfico de cada capa nueva bajo 50.000 triángulos: cumplido.
- Verificación: `npm run verificar` correcto al inicio (línea base sobre `cc92d1e`, confirmada en `67abb42`) y al cierre. Cero errores de consola y cero solicitudes externas. El recorrido sigue en 39 estados; `npm run respaldo` regenerado con 39 imágenes.
- Pendientes:
  - Alejandro: revisar las decisiones de dibujo de la 9.a (familias y enlaces propuestos, un solo tipo «comercio», límites municipales por cabecera, capas de P18 a P20, rótulos, enlaces quietos).
  - Las cifras de REDMAC de P20 siguen en `verificar` (fuente en línea, fuera de la carpeta). No se añadió ninguna cifra.
  - Dos datos por verificar nuevos en `actores.json` (bloque `red`): disposición ilustrativa de familias y enlaces, y límites municipales sin correspondencia con la cartografía.
  - 9.b: marcadores y rótulos de los 18 actores, actores institucionales, figuras territoriales, enlaces de conocimiento, semillas y gobernanza, P13 y P21, y cotejo de la Ley 2046 y la Res. 331.
  - Clic sobre un mercado: el ancla de la cabecera ya responde al clic (etapa 6); no se revisó con los marcadores nuevos.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 9.b.

### 2026-11-15 · Etapa 9.b. Actores, figuras territoriales y sujeto plural

- Estado: cerrada. Plan aprobado por Alejandro al inicio de la sesión, con tres respuestas suyas: en P13 el límite del territorio lo muestran las figuras territoriales (sin polígono nuevo en S0); P21 en dos pasos; la reserva natural va sobre la finca faro y, si la fuente no lo dice de forma literal, queda en `verificar`.
- Hecho:
  - Marcadores de actores (`src/actores/marcadores.js`, capa `actores`): un punto por actor con color y forma según su categoría. 15 marcadores de 14 actores (las familias de ladera tienen dos). Sin marcador: mercados, red y SPG (capas propias) y MADR y ADR (escala nacional, sin ancla en el bloque).
  - Figuras territoriales (`figuras.js`, capa `figuras_territoriales`): resguardo indígena y consejo comunitario con contorno irregular fijo, relleno translúcido y rótulo, sin rasgos figurativos; reserva natural sobre el lindero y las teselas de la finca faro.
  - Lindero resaltado (`lindero.js`, capa `lindero_territorio`): perímetro de las cuatro fincas tipo, con el rótulo «Lindero de propiedad · Una familia decide» en la finca faro.
  - Enlaces: las tres relaciones pendientes (conocimiento, semillas, gobernanza) en la capa nueva `vinculos_actores`, y dos relaciones del tipo comercio para P21: proximidad (capa `proximidades`) y compras públicas (capa `compras_publicas`). Todas solo en S2 y S3. `enlaces.js` no cambió de lógica; cada relación tiene su clave de verificación (`enlaces_…`).
  - P13 (S0): lindero, figuras y marcadores, sin enlaces. P21: paso «Sujeto plural» (vista general, enlaces de los cinco tipos de relación y marcadores) y paso «Circuitos cortos y compras públicas» (ciudad de cerca, proximidades y compras públicas). El recorrido pasa de 39 a 40 estados.
  - El polígono de la red se define ahora por los nodos de la relación de comercio (`relaciones` en `red.poligono`), para no contar a los actores que no pertenecen a la red. El contorno no cambió.
  - Relleno sobre el relieve compartido por el polígono y las figuras (`relleno.js`). La leyenda admite entradas válidas para varias capas (`capas`). El rótulo «Cabeceras del sur» pasó de la capa de mercados a la del polígono, para que no aparezca en P21.
  - Cotejo de fuentes (carpeta «TC» de Drive, con `rg` sobre el texto):
    - Ley 2046 de 2020, art. 7, literal a: las entidades que contratan alimentos con recursos públicos deben adquirir a pequeños productores locales y a productores locales de la agricultura campesina, familiar y comunitaria, o a sus organizaciones, un mínimo del 30 % del valor total del presupuesto destinado a la compra de alimentos. Art. 4: definiciones de circuitos cortos de comercialización y de sistema participativo de garantía. Localizadores anotados en P21, en el actor de colegios y en el del SPG; el dato por verificar de P21 quedó resuelto.
    - Levidow et al. (2023, §2.2): los circuitos cortos dependen de «a geographical and relational proximity between producers and consumers» (con base en Darolt et al. 2013); distingue además proximidad organizativa, cultural, geográfica e institucional.
    - López-García y González de Molina (2021, §6): sujeto plural que reúne actores sociales diferenciados, más allá de la división entre lo urbano y lo rural.
    - Res. 331 de 2024: línea 1.2 (escuelas agroecológicas y de promotores), línea 1.10 (equipos de agroecología en las entidades territoriales), línea 2.1 (Reservas Naturales de la Sociedad Civil entre las figuras de áreas protegidas privadas) y, en la gobernanza de la política, las instancias municipales (alcaldías que promueven planes, programas y proyectos municipales de agroecología).
    - Calle et al. (2022): la finca se nombra «El Hatico Nature Reserve»; §11.7.3 la presenta como miembro fundador de Resnatur, «the Colombian Network of Private Nature Reserves». La expresión «de la sociedad civil» no figura de forma literal para la finca.
  - Verificación: `scripts/lib/revisar-actores.mjs` cubre ahora P13, P18, P20 y los dos pasos de P21 (capturas `actores-P13`, `actores-P21-1` y `actores-P21-2`, además de las de la 9.a) y comprueba que los rótulos no se enciman; `revisar-actores-contenido.mjs` revisa categorías, marcadores, figuras, lindero y relaciones.
- Presupuesto gráfico (triángulos y llamadas de dibujo que suma cada capa, 1600×900): lindero resaltado 5.712 y 2; figuras territoriales 8.140 y 12; marcadores de actores 0 y 6; enlaces de conocimiento, semillas y gobernanza 7.056 y 9; proximidades 2.688 y 5; compras públicas 1.344 y 5. Tope por capa: 50.000 triángulos.
- Decisiones:
  - En S0 y S1 los actores aparecen sin enlaces de ningún tipo; la validación lo exige para todas las relaciones.
  - El rótulo de la reserva dice «Reserva natural · Finca faro (referencia El Hatico)»; la expresión completa queda en `verificar`.
  - P13 con seis rótulos (lindero, tres figuras, ingenio y acueducto comunitario). El de la alcaldía se retiró porque tapaba a los vecinos; su marcador permanece.
  - El rótulo de la escuela agroecológica va con la relación de conocimiento (solo en el primer paso de P21).
  - Cámara de P21 acercada a la ciudad (distancia 1.050, elevación 46) para el segundo paso; el primero usa la vista general.
  - Capa `actores` redefinida en `territorio.json` como marcadores; los vínculos tienen capa propia.
- Desvío respecto del plan aprobado: el plan anunciaba una nota en la leyenda sobre MADR y ADR. La cabecera de la leyenda solo admite una nota breve; el motivo quedó en `contenido/actores.json` (`red.sin_marcador`) y aquí, sin texto en pantalla.
- Criterios de aceptación (etapa 9 completa):
  - Siete mercados aislados en S0 y en red en S2: cumplido (9.a; se mantiene con todas las capas de la red forzadas en S0).
  - El polígono de la red cruza el límite departamental: cumplido (9.a).
  - Rótulos legibles con siete visibles como máximo: cumplido (P13 seis, P18 tres, P20 cinco, P21 tres en cada paso), sin rótulos encimados, fuera de la ventana ni sobre la interfaz.
  - Presupuesto gráfico de cada capa nueva bajo 50.000 triángulos: cumplido.
- Verificación: `npm run verificar` correcto al inicio (línea base sobre `d92b20b`). Cero errores de consola y cero solicitudes externas. El recorrido pasa de 39 a 40 estados; `npm run respaldo` regenerado con 40 imágenes.
- Rectificación (sesión siguiente, 2026-11-15): esta entrada dio por correcta la verificación de cierre antes de que terminara. Terminó con una falla, «Recorrido: cámara con fallas en P21». La causa estaba en la comprobación: `scripts/lib/revisar-paradas.mjs` comparaba con la cámara de la parada y P21 tiene cámara propia en su primer paso (vista general); la maqueta se comportaba según el diseño (`camaraDe`). Se corrigió la comprobación (cámara del primer paso superpuesta a la de la parada) y la verificación completa quedó correcta (informe del 2026-11-15T19:45Z). Lección: no registrar un resultado de verificación antes de leerlo.
- Pendientes:
  - Alejandro: revisar las decisiones de dibujo de la 9.b (categorías, posiciones, extensión de las figuras, pares de enlaces, rótulos, cámara de P21) y las de la 9.a.
  - Alejandro, `GUION.md`, sección 2: la alcaldía cita «Res. 331, línea 1.10 y lineamiento 2» para «recursos, capacitaciones, plan municipal». La línea 1.10 trata los equipos de agroecología en las entidades territoriales y los planes municipales figuran en la gobernanza (instancias municipales); el lineamiento 2 no trata el papel de la alcaldía, y la resolución no nombra recursos ni capacitaciones. En `actores.json` el localizador quedó corregido y el resto en `verificar`.
  - Dato por verificar: condición de reserva natural de la sociedad civil de la finca faro (falta una fuente que lo diga de forma literal).
  - Las cifras de REDMAC de P20 siguen en `verificar`.
  - En el primer paso de P21 los enlaces de conocimiento, semillas y gobernanza se concentran en la ladera norte; valorar menos pares si la imagen resulta cargada.
  - MADR y ADR sin representación en la maqueta; decidir si se quiere un marcador fuera del bloque.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 10.

### 2026-11-15 · Corrección del cierre de la 9.b

- Sesión abierta para la etapa 10. La verificación de cierre de la 9.b, que seguía corriendo al abrir, terminó con una falla («Recorrido: cámara con fallas en P21»), así que la sesión empezó por corregir (protocolo, paso 3).
- Hecho: `scripts/lib/revisar-paradas.mjs` compara ahora la cámara con la del primer paso superpuesta a la de la parada (P21 tiene cámara propia en su primer paso desde la 9.b). La maqueta no cambió.
- Verificación: `npm run verificar` completo y correcto (informe del 2026-11-15T19:45Z), con cero errores de consola y cero solicitudes externas. Commit `b0a5a7c`.
- Por indicación de Alejandro, la sesión siguió con la 10.a.

### 2026-11-15 · Etapa 10.a. Motor de reglas, panel de condiciones y preajustes

- Estado: cerrada. Plan aprobado por Alejandro, con tres respuestas suyas: S1 se deriva con una regla nueva «C3 + C6 sin C5» (borrador); la tecla T abre el panel en cualquier parada; tras la corrección de la 9.b, seguir con la 10.a en la misma sesión. La etapa 10 queda dividida en 10.a y 10.b (`PLAN.md`).
- Hecho:
  - Contenido (`contenido/condiciones.json`): rótulo corto por condición; regla V8 «C3 + C6 sin C5» → S1 con el efecto `escalamiento_vertical`; `reemplaza` en V2, V5 y V6 (una regla cumplida retira el efecto que contradice); bloque `derivacion` (escenario de base S0, orden de precedencia S3, S2, S1, «S3 presupone S2» y capas por efecto); `preajustes` S0 a S3; textos del panel.
  - Motor (`src/reglas/motor.js`): función pura sin navegador. De las condiciones activas deriva el escenario, las reglas cumplidas, los efectos, las capas y, por condición, si tiene efecto territorial y qué le falta. Solo conoce el significado de «todas», «alguna» y «ninguna».
  - Estado (`src/reglas/reglas.js`): con la capa `teoria_cambio` encendida, propone al almacén el escenario y las capas (las de la parada más las derivadas). El cambio de escenario lo anima la transición de coberturas que ya existía (2 s).
  - Panel (`src/ui/condiciones.js`, `condiciones.css`): a la izquierda, en el lugar de la botonera, que se oculta mientras está abierto. Preajustes S0 a S3, diez interruptores, escenario derivado con su rótulo corto (S3, «Escenario de referencia»), efectos de las reglas cumplidas y avisos: marca ▲ en la fila, «C7 · Faltan C5 y (C4 o C6)» y el mensaje completo de la última condición activada. Hasta tres avisos; el resto se resume en una línea.
  - Tecla T (`teclado.js`): abre el panel sobre la parada actual con el preajuste de su escenario y lo cierra restituyendo la parada; en P19 devuelve las condiciones a cero. Al avanzar de parada el panel se cierra.
  - Hash: `#c=C5,C7` guarda las condiciones activas y abre el panel al cargar (`parametros.js`, `hash.js`).
  - Vista: con el panel abierto, el corrimiento lateral de la escena pasa de 8 a 2,5 rem, de forma gradual (0,8 s; inmediato con `#captura=1`), para centrar la maqueta entre el panel y la ficha (`src/escena/escena.js`). Cámara de P19 de 2.500 a 3.100.
  - Capas derivadas (solo capas ya construidas): `enlaces_red` → `red_mercados` y `spg`; `poligono_red` → `poligono_red`; `corredores_continuos` → `eep`; `nutrientes_con_retorno` → `flujos_nutrientes`; `compras_publicas_activas` → `compras_publicas`; `escalamiento_vertical` → `flujos_conocimiento` (capa aún sin módulo, de la etapa 11: queda conectada).
  - Validación (`scripts/lib/revisar-reglas-contenido.mjs`, en `npm run validar`): referencias de la derivación y de los preajustes, textos del panel, cada preajuste deriva su escenario y, sobre las 1.024 combinaciones, ninguna condición sola cambia el escenario y toda combinación que cumple la regla de S3 cumple la de S2. Reparto: S0 704, S1 128, S2 168, S3 24; condiciones mínimas: S1 2, S2 3, S3 6.
  - Verificación (`scripts/lib/revisar-reglas.mjs`, sección «Teoría de cambio» del informe): carga directa con `#c=`, los cuatro preajustes (escenario, interruptores, marcas, capas, rótulos, panel sin cortes, letra de 1 rem), diferencia de imagen entre preajustes, cada condición sola con su aviso, tecla T en P17 (S1), cierre al avanzar y búsqueda de claves de reglas en el código.
- Presupuesto gráfico: el panel es HTML, cero triángulos. Las capas derivadas son las ya medidas. Cuadro de P19 por preajuste (1600×900, triángulos y llamadas): S0 y S1, 1.267.798 y 44; S2, 1.394.428 y 57; S3, 2.192.632 y 72 (en S3 suman la vegetación del escenario, la EEP y los flujos de nutrientes, que mantienen el dibujo continuo).
- Decisiones:
  - El panel muestra el rótulo corto del escenario («S2 · Territorio de la red») y deja el nombre completo en el texto emergente, para no pasar de una línea.
  - Solo se listan los efectos de las reglas cumplidas (tabla de `GUION.md`, sección 6.5); los efectos propios de cada condición quedan implícitos en el interruptor.
  - `corredor_incompleto` quedó sin capa: los radios de polinizadores de la 8.b se enciman con el rótulo de los mercados en la vista lejana y no muestran un corredor interrumpido.
  - El rótulo «Universidad · Aliado externo» (capa `spg`) se limita a S2: en S3 se encimaba con el de compras públicas.
  - Medida de «distinguible en captura»: fracción de la maqueta (sin el fondo) que cambia de color entre dos preajustes, con un mínimo de 2 %, además de coberturas distintas.
- Desvíos respecto del plan aprobado: el título del panel es «Condiciones» (el plan no lo fijaba) y la advertencia quedó como «Reglas didácticas» en la cabecera, sin «sin calibración empírica» (la frase completa está en el texto emergente y en las notas de P19); el panel mide 19 rem (el plan decía unos 22); `enlaces_red` no enciende los marcadores de actores (llenaban la leyenda y sumaban rótulos).
- Criterios de aceptación (etapa 10):
  - Los cuatro preajustes producen paisajes distinguibles en captura: cumplido. Fracción de la maqueta que cambia entre capturas (`capturas/reglas-S0.jpg` a `reglas-S3.jpg`): S0 y S1 4,5 %; S0 y S2 42,9 %; S0 y S3 56,4 %; S1 y S2 44,5 %; S1 y S3 55,3 %; S2 y S3 38,3 %. S0 y S1 es el par más débil: solo cambian los lotes de caña que pasan a manejo orgánico, como define el escenario (la geometría de la matriz permanece); medido sobre toda la pantalla es un 0,6 %. La capa `flujos_conocimiento` (etapa 11) lo reforzará.
  - Ninguna condición sola produce S2: cumplido (validación sobre las 1.024 combinaciones y comprobación en el navegador, diez de diez en S0).
  - Todas las reglas en `contenido/`: cumplido (`src/reglas/` y `src/ui/condiciones.js` sin claves de condiciones, reglas, efectos ni escenarios).
  - Quedan para la 10.b el diagrama 2D y la aparición gradual de las capas superpuestas (trabajo de la etapa sin criterio propio).
- Verificación: `npm run verificar` correcto al cierre (informe del 2026-11-16T00:19Z, leído al terminar): cero errores de consola y cero solicitudes externas; 26 de 26 paradas con la cámara en su lugar; rótulos de escena en los preajustes: 3, 3, 5 y 6 (máximo 7), sin encimarse; letra mínima del panel 1 rem. La línea base fue la verificación de la corrección de la 9.b (19:45Z). `npm run respaldo` regenerado por el cambio de cámara de P19 (40 de 40 imágenes). Contenido: 66 localizadores y 23 datos por verificar, sin cambio.
- Pendientes:
  - Alejandro: revisar la regla V8, los preajustes, los rótulos cortos y las capas por efecto (lista en «Decisiones pendientes»). `GUION.md`, sección 6.5, no incluye V8 ni los preajustes.
  - S3 en P19 reúne seis capas de trazos sobre la maqueta alejada; valorar menos capas o una cámara propia.
  - El texto del efecto «Rótulo de detonante, sin cambio del paisaje» aparece en el panel sin que exista aún el rótulo en la escena (10.b).
  - 10.b: diagrama 2D, aparición gradual de capas, dibujo de los efectos sin capa, condiciones en la vista del presentador (la etapa 12 las opera desde allí) y capturas de los preajustes en el respaldo (hoy P19 tiene una sola imagen, en S0).
  - Con la tecla T en paradas cercanas (finca, lote) el panel tapa parte de la escena.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 10.b.

### 2026-11-16 · Aprobaciones de la 10.a y vista previa

- Aprobaciones de Alejandro (misma sesión, tras el cierre de la 10.a): regla V8 «C3 + C6 sin C5» para S1; preajustes (S0 sin condiciones, S1 = C3 y C6, S2 = C3 a C7, S3 = las diez); rótulos cortos de los interruptores; cámara de P19 a 3.100; S3 en P19 con sus seis capas; desvíos del plan (título «Condiciones» con la nota «Reglas didácticas», panel de 19 rem, red sin marcadores de actores). En `contenido/condiciones.json`, la regla V8 y los textos del panel pasan a `revisado`; las condiciones C1 a C10 siguen en `borrador` (sus nombres, mensajes y fuentes no se revisaron).
- Vista previa: `vista-previa/escenario.html` no se actualizaba desde la 7.c.a (el protocolo no lo pide al cierre y las etapas 7.c.b a 10.a no lo hicieron). Regenerado con `npm run vista-previa` (1.122 kB). Para que no vuelva a quedar atrás, `npm run verificar` ejecuta ahora `scripts/vista-previa.mjs` cuando la verificación termina correcta (`package.json`).
- Verificación: `npm run validar` correcto. El archivo único regenerado abre por `file://` en `#p=P19&c=C4,C5,C7` con el panel abierto, S2 derivado, cero errores de consola y cero solicitudes externas. No se repitió `npm run verificar` completo: el código es el de la verificación de las 00:19Z; solo cambiaron dos marcas de `estado_texto` y el script de `package.json`.
- Pendiente: Alejandro, llevar V8 y los preajustes a `GUION.md`, sección 6.5.

### 2026-11-21 · Fuentes nuevas y cotejo de la Res. 331

- Fuentes aportadas por Alejandro y subidas a la carpeta «TC» de Drive (`Prueba Oral/Transition`): Mier y Terán et al. (2018) y Giraldo y Rosset (2018). Registradas en `contenido/fuentes.json` como «en carpeta», con nota sobre su integridad: Giraldo y Rosset completo (versión en línea de 2017, pp. 1 a 20, hasta las notas biográficas); Mier y Terán completo en texto (pp. 637 a 665), con la bibliografía cortada quizá en sus últimas entradas (el archivo pesa exactamente 90.000 bytes y termina en Wittman y Blesh 2017).
- Correspondencia de C1 a C8 con los impulsores de Mier y Terán et al. (2018), por cotejar en las referencias de `condiciones.json` (siguen como `mieryteran:verificar`): C1 driver 1 (crisis), C2 driver 5 (discurso movilizador), C3 driver 3 (prácticas), C4 driver 4 (enseñanza y aprendizaje constructivistas), C5 driver 2 (organización social y proceso social intencionado), C6 driver 6 (aliados externos), C7 driver 7 (mercados favorables), C8 driver 8 (políticas favorables y oportunidades políticas).
- Res. 331 de 2024 (texto en el directorio temporal, búsqueda con `rg`):
  - Soberanía alimentaria: en el objeto (art. 4) y en el objetivo general del anexo (p. 47), con la misma redacción: «sistemas alimentarios territoriales sustentables, resilientes y equitativos que contribuyan a la transformación productiva, la soberanía alimentaria, la conservación de la biodiversidad y el buen vivir»; definida en el art. 3, num. 12. Resuelve la pregunta pendiente sobre el resultado final del diagrama.
  - Transformación y economía solidaria: la definición de agroecología (art. 3, num. 3, ajustada de Acevedo y Waeger 2019) incluye «producción, transformación y consumo» y la «generación de formas de economía propia»; el num. 6 define la economía popular y solidaria; el lineamiento 3 (art. 5 y anexo) reorganiza «los procesos de producción, transformación, distribución y consumo» e incluye la economía social y solidaria; estrategias 3.1 (economías populares y asociatividad), 3.2 («circuitos económicos solidarios»), 3.4 (instrumentos financieros para economías solidarias) y 3.5 (SPG para productos «frescos y transformados»); tercer objetivo específico: «alimentos y productos agroecológicos».
  - Territorialidades: el art. 6 nombra Zonas de Reserva Campesina y Territorios Campesinos Agroalimentarios para la territorialización de la política.
- Otros cotejos: Wezel et al. (2020), tabla 1, principio 7 (diversificación económica: «value addition opportunities», escalas FA y FS); TAPE (Mottet et al. 2020): elemento «economía circular y solidaria» del CAET y dimensión económica del paso 2.
- Sin cambios en el plan ni en la maqueta: pendiente de la conversación con Alejandro sobre los ajustes.

### 2026-11-22 · Ajuste del plan: campesinado, tierra y economía propia

- Sesión sin código. Alejandro aprobó los ajustes propuestos tras revisar el plan frente a dos insumos suyos (una conferencia pública sobre la agroecología en el contexto político nacional y una conversación sobre transformación y economía solidaria) y pidió modificar el plan con ellos.
- Hecho:
  - `PLAN.md`: sección 6 nueva (motivo, catorce ajustes A1 a A14 con su etapa, vocabulario, lo que queda fuera de la pantalla y fuentes); trabajo y criterios añadidos en las etapas 10.b (A1 a A4), 11 (A5 a A10, con previsible división en 11.a y 11.b), 12 (A11 a A13) y 14 (A14); opcional O7 (transformación en la ladera, solo con fuente); un riesgo nuevo en la tabla de riesgos.
  - `GUION.md`, con los textos aprobados y la marca «ajuste del 2026-11-22»: pregunta orientadora con «excelencia predial» (§1); zona de reserva campesina en las entidades y organización de familias en los actores (§2); fuente de C1 a C8 con impulsor y página de Mier y Terán et al. (§6.2); supuesto H8 (§6.3); resultado final con soberanía alimentaria (§6.4); regla V8, preajustes y demostración sin C8 (§6.5); fuente del lente ④ (§7); filas de P13, P19, P21, P23 y P25 y consigna de la tarea (§8); términos nuevos y términos a evitar (§9); precauciones 11 y 12 (§10); fuentes `mieryteran` y `giraldorosset` en carpeta (§11).
  - `CLAUDE.md`: regla de vocabulario de la economía de la transición.
- Decisiones:
  - La tierra entra como supuesto (H8), no como condición: una C11 cambiaría reglas y panel sin respaldo en la fuente de las condiciones.
  - La transformación entra por P21 y P23 sin minutos nuevos; la planta comunitaria o trapiche en la ladera (O7) solo con una fuente sobre agroindustria rural campesina en la región.
  - El repositorio es público: el plan nombra los insumos de forma genérica, sin personas.
  - Comprobado con el motor: desde el preajuste S3, sin C8 queda S2 con la red (red de mercados, SPG y polígono).
- Verificación: `npm run validar` correcto; sin cambios en el código ni en `contenido/`.
- Pendientes: Alejandro, revisar en `GUION.md` las filas marcadas «ajuste del 2026-11-22» y la posición propuesta de la zona de reserva campesina.
- Siguiente: Etapa 10.b.

### 2026-11-23 · Etapa 10.b.a. Diagrama de la teoría de cambio y ajustes A1 a A4

- Estado: cerrada. Plan aprobado por Alejandro, con tres respuestas suyas: diagrama en superposición a la derecha del panel (tapa la maqueta mientras está abierto); la 10.b se divide en 10.b.a (contenido y HTML) y 10.b.b (escena 3D); añadir C3 a la regla V6.
- Línea base: `npm run verificar` correcto al abrir (informe del 2026-11-23T12:42Z). Capturas revisadas: `reglas-S3.jpg` y `presentador.png`.
- Cotejos (Drive, búsqueda con `rg`, sin leer los textos enteros):
  - Mier y Terán et al. (2018): las páginas de `GUION.md` §6.2 coinciden con los títulos de sección (impulsor 1, p. 645; 2, p. 645; 3, p. 646; 4, p. 647; 5, p. 649; 6, p. 650; 7, p. 652; 8, p. 653). La lista de los ocho impulsores está en la p. 644 e invierte el orden de 3 y 4 respecto de los títulos («(3) constructivist teaching–learning processes; (4) effective agroecological practices»); los localizadores siguen los títulos. El impulsor 8 termina en la p. 654.
  - Giraldo y Rosset (2018): el pasaje sobre la tierra («They must struggle for land and defend their territories from land grabbers») está en la sección «Agroecology and development alternatives». El archivo no marca páginas: la p. 14 de `GUION.md` (H8) queda por verificar y en pantalla va la sección.
  - Res. 331: el PDF pesa más de 10 MB y el conector no lo descarga. Se usan los cotejos del 2026-11-21 (anexo, pp. 29 y 47; art. 4).
- Hecho:
  - Contenido (`contenido/condiciones.json`): C1 a C8 con `mieryteran:impulsor N, p. X` (A3); `origen` con `mieryteran:pp. 644 a 654`, rótulo corto «C1 a C8» y nota sobre el orden de la p. 644; supuesto H8 con sus fuentes (A1); resultado final «Sistema alimentario territorial agroecológico que contribuye a la soberanía alimentaria», con `res331:art. 4` y `res331:anexo, p. 47` (A2), que se alcanza con S3 y las cinco intermedias; H8 ligado al final y H1 a la regla V8; bloque `diagrama` con sus textos y los dos grupos de condiciones con su fuente.
  - Regla V6: C3 añadida a `todas` y configuración «S2 + C3 + C8 + C9 + C10», también en `GUION.md` §6.5. Antes, sin C3 se llegaba a S3 con «Corredores continuos» y «Corredor incompleto» a la vez. Reparto de las 1.024 combinaciones: S0 704, S1 128, S2 180 (antes 168), S3 12 (antes 24); mínimo de S3, 7 condiciones (antes 6). Los preajustes no cambian; desde S3, sin C8 sigue quedando S2.
  - Motor (`src/reglas/motor.js`): `evaluar()` devuelve además `final` y `supuestos` (en juego por las reglas cumplidas, las intermedias alcanzadas y el final).
  - Diagrama (`src/ui/diagrama.js`, `diagrama.css`; montado en `src/ui/interfaz.js`): superposición opaca a la derecha del panel. A la izquierda, la situación de partida y las condiciones en dos grupos («Impulsores de la masificación» y «Dimensión biofísica y gobernanza de recursos») con su fuente; a la derecha, los resultados intermedios, el resultado final con su fuente y, debajo, H1 a H8 con su fuente en el mismo párrafo. Quince enlaces en SVG: tenues, activos (origen activo) y completos (destino alcanzado). Resalta las condiciones activas, la marca ▲ de las que no tienen efecto territorial, los resultados alcanzados y los supuestos en juego, y rotula el escenario derivado.
  - Apertura: clave `diagrama` en `src/estado.js`, tecla D (`teclado.js`) y botón «Diagrama» del panel, junto a la línea de origen de C1 a C8 (A3, `src/ui/condiciones.js`). Con el panel cerrado, D lo abre con el preajuste del escenario, como T. El diagrama se cierra con el panel y al cambiar de parada o de paso (`src/reglas/reglas.js`). En modo libre, la D sigue moviendo la cámara y queda el botón.
  - Vista del presentador: la principal publica `condiciones`, `capas` y `diagrama` (`canal.js`, filtrados por tipo en `presentador.js`); en la parada actual, una fila de solo lectura con las condiciones, el escenario derivado, las condiciones sin efecto (▲) y «Diagrama» si está abierto (`paneles.js`). La etapa 12 las vuelve operables.
  - Validación: aviso de vocabulario (A4) por «agronegocio», «empresario» y «rentabilidad», fuera de las citas (`revisar-textos.mjs`); hoy, ninguno en `contenido/`. En `revisar-reglas-contenido.mjs`: textos del diagrama, supuestos y resultados con referencias conocidas, cada condición de un grupo cita la fuente del grupo con localizador y solo el preajuste de S3 alcanza el final.
  - Verificación (`scripts/lib/revisar-diagrama.mjs`, llamado desde `revisar-reglas.mjs`; `verificar.mjs` sin cambios): sincronía con el motor en los cuatro preajustes y en cada condición sola, fuentes del final, de los supuestos y de los grupos, sin texto fuera del recuadro a 1600 × 900 y a 1280 × 720, letra mínima, botón, tecla D, cierre al avanzar y con T. Dos pruebas nuevas en la vista del presentador (`revisar-presentador.mjs`).
- Presupuesto gráfico: el diagrama y la fila del presentador son HTML (cero triángulos). Con el diagrama abierto la escena sigue dibujándose detrás.
- Decisiones:
  - Los supuestos llevan la fuente en el mismo párrafo y los resultados intermedios ocupan una columna ancha (una línea cada uno, salvo R5): así caben H1 a H8 completos con letra de 1 rem.
  - La situación de partida muestra el nombre de S0; el texto de Magrini et al. (con localizador pendiente) va en el texto emergente.
  - En el panel, la línea de origen muestra la fuente con localizador y el texto completo va en el texto emergente; el botón «Diagrama» va en esa línea porque en la cabecera partía «Reglas didácticas» en dos líneas.
  - H6 y H7 se muestran sin vínculo: H6 es la escala de finca del suelo y H7 es transversal.
- Criterios de aceptación:
  - H8 y el resultado final con soberanía alimentaria visibles en el diagrama, con fuente: cumplido (`capturas/diagrama-S3.jpg`).
  - C1 a C8 con localizador de Mier y Terán et al. (2018) y cero `mieryteran:verificar`: cumplido (validación y `rg`).
  - Diagrama sincronizado con los interruptores: cumplido en los cuatro preajustes y en las diez condiciones solas.
  - Aviso de vocabulario en `npm run validar`: cumplido.
- Verificación: `npm run verificar` correcto al cierre (informe del 2026-11-23T14:59Z, leído al terminar). Cero errores de consola y cero solicitudes externas; 26 de 26 paradas con la cámara en su lugar; sincronía y cronómetro del presentador, 25 de 25; diagrama sin texto fuera del recuadro y con letra mínima de 1 rem en las dos ventanas; panel sin cortes en los preajustes y en cada condición sola. Contenido: 65 localizadores (antes 66) y 24 datos por verificar (antes 23, por la página de H8). `vista-previa/escenario.html` actualizado (1.132 kB). No se regeneró `npm run respaldo`: no cambió ninguna cámara ni parada, y las capturas del diagrama en el respaldo son de la 10.b.b.
- Pendientes:
  - Alejandro: revisar el diagrama (`capturas/diagrama-S0.jpg` a `diagrama-S3.jpg`), sus textos y vínculos (en `borrador`), el criterio del resultado final y la página de Giraldo y Rosset para H8 (lista en «Decisiones pendientes»). En `GUION.md` §6.3, H8 cita «Giraldo y Rosset 2018, p. 14».
  - 10.b.b: aparición gradual de las capas, efectos sin capa en la escena (rótulos de detonante, islas, corredor incompleto, actores según el efecto) y capturas de los preajustes y del diagrama en el respaldo.
  - Fuera de alcance (etapa 11): IPPTA (`ippta_una_finca`) y flujos de conocimiento (`escalamiento_vertical`).
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 10.b.b.

### 2026-11-23 · Etapa 10.b.b. Escena de la teoría de cambio

- Estado: cerrada. Plan aprobado por Alejandro sin cambios. La etapa 10 queda cerrada.
- Línea base: `npm run verificar` correcto al abrir (informe del 2026-11-23T15:42Z; mismo código del cierre de la 10.b.a).
- Hecho:
  - Fundido de las capas superpuestas (`src/escena/aparicion.js`): `mostrar(grupo, visible)` funde la opacidad de los materiales de 0 a 1 en 0,8 s y de 1 a 0 en 0,5 s, con GSAP, y pide cuadro mientras dura. Las partículas tienen un uniforme `uOpacidad` nuevo (`src/flujos/particulas.js`). Se usa en flujos, actores, trazos de las fincas y EEP. Los rótulos de escena entran con un fundido CSS (`src/ui/capas.css`). Con `#captura=1` todo es inmediato (`html[data-captura]`, `src/main.js`).
  - Efectos con capa propia (`territorio.json`, cuatro capas nuevas; `derivacion.capas_por_efecto`). `detonantes` es un rótulo único cuyo título depende de las condiciones activas, con títulos en el contenido y soporte de `tituloDe` en `src/flujos/rotulos.js` (`src/actores/detonantes.js`). `fincas_islas` es el lindero resaltado de F1, F2 y F3; `lindero.js` admite otro bloque y otro estilo y exporta `puntoRotulo`. `corredor_incompleto` es un trazo discontinuo con un hueco del 35 % en cada tramo (`src/actores/corredor.js`). `actores_efecto` reúne en `marcadores.js` los marcadores de los actores cuyo campo `efectos` (nuevo en `actores.json`) incluye un efecto presente según el motor; `actores.js` vuelve a armar una capa cuando cambia su clave de `armado`. También se conectan `corredor` con `conectores_externos`, `mercados_activos` y `mercados_aislados` con `mercados`, e `ippta_una_finca` con `ippta` (sin módulo hasta la etapa 11). `fincas_diversificadas` y `politica_activa` quedan declarados en `sin_capa`.
  - Rótulos: el de detonantes va sobre la cabecera CAB3, elevado (`alto` 100), porque sobre el ingenio y sobre CAB5 se encimaba en S3. El rótulo «Mercado agroecológico · Sin vínculos con los demás» (P18 y P19, S0 y S1) pasa debajo de su cabecera porque tapaba la finca faro. Los rótulos de islas y corredor van en el punto medio entre F1 y F2 (`entre`).
  - `#diagrama=1` abre el diagrama con el panel, y el hash lo escribe al abrirlo y al cerrarlo (`parametros.js`, `hash.js`, `reglas.js`).
  - Respaldo: en la parada que trae el panel (P19), una variante por preajuste con condiciones y otra con el diagrama del último (`estadosDe` en `revisar-respaldo.mjs`; `respaldo.mjs`; navegación con `&v=` en `plantilla-respaldo.mjs`; rangos de diapositivas en `notas.mjs`). La huella del respaldo incluye ahora `condiciones.json`. `npm run respaldo` regenerado: 44 de 44 imágenes (antes 40), `P19-S1.jpg` a `P19-S3.jpg` y `P19-diagrama.jpg`.
  - Validación: todo efecto tiene capa o figura en `sin_capa`, y los `efectos` de los actores existen (`revisar-reglas-contenido.mjs`). Las capas derivadas cuentan como encendidas en la leyenda de la red (`revisar-actores-contenido.mjs`).
  - Verificación (`scripts/lib/revisar-efectos.mjs`, llamado desde `revisar-reglas.mjs`): cada condición sola y las parejas de las reglas que reemplazan un efecto (C7 + C5, C9 + C3) encienden las capas del motor, el título del detonante y los actores esperados. También se comprueban los rótulos (siete como máximo, sin encimarse), los triángulos y llamadas añadidos, el fundido en una carga sin `#captura=1` y el cambio inmediato con `#captura=1`. Capturas `efectos-islas.jpg`, `efectos-corredor.jpg` y `efectos-actores.jpg`. `detonantes.js` y `marcadores.js` entran en la búsqueda de claves de reglas en el código.
- Hallazgo sobre el fundido: en el contenedor sin tarjeta gráfica, el primer cuadro tras encender capas nuevas tarda unos 5 s, y el reloj de GSAP salta al final del fundido. En un equipo con tarjeta gráfica dura lo previsto. Como en `camara.js`, el reloj de GSAP se pone al día antes de cada fundido (`gsap.ticker.tick()`).
- Presupuesto gráfico (sobre S0 en P19): fincas como islas, 4.224 triángulos y 2 llamadas; corredor incompleto, 912 y 2; actores por efecto, 3 llamadas sin triángulos; detonantes, sin geometría; conectores externos (C9 + C3), 2.544 y 2. Preajustes de P19: S1 con 47 llamadas (antes 44), S2 con 60 (antes 57) y S3 con 75 (antes 72), con los mismos triángulos. Rótulos de escena por preajuste: 3, 3, 5 y 7.
- Decisiones: un solo rótulo de detonantes para no pasar de siete en S3; islas solo con C3 sola (V1), porque en S1 a S3 la cobertura del escenario ya muestra la diversificación; organización social (C5) con las familias de ladera hasta que la etapa 11 añada la organización de familias (A7).
- Criterios de aceptación:
  - Capas superpuestas con aparición y desaparición graduales, sin cambio en las capturas con `#captura=1`: cumplido.
  - Cada efecto con dibujo previsto tiene capa y se ve con su condición sola en P19: cumplido (12 de 12 casos).
  - Siete rótulos como máximo en P19 con cada preajuste y cada condición sola: cumplido (S3, 7).
  - Respaldo con los preajustes S1 a S3 y el diagrama de P19: cumplido (44 imágenes).
- Verificación: `npm run verificar` correcto al cierre (informe del 2026-11-23T16:47Z, leído al terminar). Cero errores de consola y cero solicitudes externas; 26 de 26 paradas con la cámara en su lugar; presentador 25 de 25; respaldo 44 de 44, con el contenido igual al de la generación; sin avisos de redacción. `vista-previa/escenario.html` actualizado (1.140 kB).
- Pendientes:
  - Alejandro: revisar las capturas `efectos-*.jpg` y `P19-*.jpg` del respaldo, y los textos y posiciones de `red.efectos` (lista en «Decisiones pendientes»). Probar la duración del fundido en el MacBook Air.
  - Las capas a escala de finca (islas y corredor) se ven pequeñas con la cámara de P19 (3.100). Si hiciera falta, una cámara propia de la actividad entra en la etapa 12.
  - Etapa 11: IPPTA (capa `ippta`, ya conectada a V4) y flujos de conocimiento (capa `flujos_conocimiento`, conectada a V8).
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 11.

### 2026-11-29 · Etapa 11.a. Lentes, capa histórica y vista S1

- Estado: cerrada. Plan aprobado por Alejandro, con tres respuestas suyas: 1986 con las cifras de Calle et al. y un tipo de cobertura nuevo; cita de Magrini et al. en traducción propia; 11.a con P14, P16 y P17. La etapa 11 queda dividida en 11.a y 11.b (`PLAN.md`).
- Línea base: `npm run verificar` correcto al abrir (informe del 2026-11-29T15:00Z), sobre `6d8d8e4`, con `main` ya incluido en la rama.
- Cotejos (Drive y `rg`, sin leer los textos enteros):
  - Magrini et al.: la cita del contraste está en la introducción («Note that it is a transition and not a revolution, because it does not explicitly entail the need for other changes relative to the capitalist foundations of the societal model underpinning our agriculture and food»). Los cinco mecanismos de retornos crecientes (Arthur 1989) están en la sección «Transitions Are Embedded in Lock-In Situations»; sirven para el dato de partida y para P15. El archivo no marca páginas y el año sigue por verificar.
  - Giraldo y Rosset (2018): tabla 1, «Conform versus transform: the two camps of contemporary agroecology» (sección «The dispute for agroecology»).
  - Calle et al. (2022), §11.2: «The lower Amaime basin retained an extensive forest cover until the 1950s». Entre 1950 y 1970, la agricultura se expandió a costa de bosques, humedales y ganadería. Entre 1986 y 2018, en la cuenca baja del Amaime (Murgueitio 2019), los cultivos perennes (sobre todo caña) pasaron del 62,2 al 74 % y los anuales del 15,3 al 2,2 %. Los humedales ocuparon casi una cuarta parte del valle.
- Hecho:
  - Lentes (P14): una capa por lente (`lente_l1` a `lente_l4`, `src/actores/lentes.js`) con sus resaltados (fincas como nichos en ①, polígono del territorio delimitado en ②) y sus rótulos (siete como máximo, sin encimarse). Ficha de la lente a la izquierda, en el lugar de la botonera (`src/ui/lente.js`, `lente.css`): número, nombre, territorio, qué resalta y fuentes. Quinto paso «Contraste» con la cita cotejada (traducción propia, original en el texto emergente) frente al título y la tabla 1 de Giraldo y Rosset (A10). Cada paso de P14 lleva su `lente` y sus capas en `paradas.json`. Localizadores `magrini:introducción` y `giraldorosset:tabla 1`. La leyenda de coberturas se oculta con las lentes.
  - Capa histórica (P16): coberturas del plano por año sobre las de S0 (`capa_historica.anios[].coberturas`; `src/coberturas/historia.js`, que también usan la leyenda y la escena). Con la capa encendida, la cobertura sigue a `anio`, con la transición de siempre. 1957, ilustrativo: bosque seco 32 %, humedal 23 %, pastura 30 %, cultivos anuales 10 %, caña 5 %. 1986: caña 62 % y cultivos anuales 15 %, con fuente, y el resto ilustrativo. Tipo nuevo `cultivos_anuales` (color ocre, forma «franjas» en la leyenda; escorrentía sin cobertura arbórea). Ficha del año a la izquierda (`src/ui/historia.js`) con la nota de valores ilustrativos.
  - Vista S1 (P17): capa `flujos_conocimiento` (`src/flujos/conocimiento.js`; datos en `procesos.json`, `conocimiento`), tres arcos con partículas desde la finca faro hacia fuera de la maqueta, con los rótulos «Visitas, cursos y protocolos», «Hacia fuera del territorio» y «Caña orgánica · La geometría de la matriz permanece» (solo en S1). El preajuste S1 de P19 la enciende (regla V8).
  - La vista se corre a la derecha (2,5 rem, como con el panel de condiciones) cuando hay una ficha a la izquierda (`src/escena/escena.js`).
  - La leyenda «Red» solo nombra las categorías de los actores por efecto que tienen marcador (`src/actores/efectos.js`, `src/ui/flujos.js`). En el preajuste S1 la columna derecha cruzaba la ficha.
  - Validación (`scripts/lib/revisar-lentes-contenido.mjs`, en `npm run validar`): capas y anclas de lentes, contraste, capa histórica y conocimiento; destinos fuera de la maqueta; proporciones de cada año (`revisar-proporciones.mjs`).
  - Verificación (`scripts/lib/revisar-lentes.mjs`, desde `revisarFlujos`; `verificar.mjs` sigue con 300 líneas): cada paso de P14 con su capa, su ficha y su contraste; cambio de lente; cobertura distinta por año, ficha y leyenda; flujos de P17; rótulos y cruces con la interfaz. Ocho capturas (`lentes-*.jpg`, `historia-*.jpg`, `s1-conocimiento.jpg`).
- Presupuesto gráfico (cuadro completo, 1600×900): lentes entre 1,26 y 1,31 M de triángulos y de 42 a 51 llamadas (② suma unos 52 mil triángulos más que ①, entre la EEP, que esa lente enciende, y el polígono; no se midió el polígono solo); P17, 1,25 M y 42 llamadas.
- Criterios de aceptación:
  - Cambio de lente en un segundo o menos: cumplido (3 ms del estado a la ficha, sin vuelo de cámara; fundido de 0,8 s).
  - P14, P16 y P17 con dibujo propio y fuentes; contraste con la cita cotejada: cumplido.
  - Siete rótulos como máximo en cada lente y cada año: cumplido (de 3 a 5).
  - Cero avisos de vocabulario: cumplido.
- Verificación: `npm run verificar` correcto al cierre (informe del 2026-11-29T15:27Z, leído al terminar). Cero errores de consola y cero solicitudes externas; 26 de 26 paradas con la cámara en su lugar; presentador 25 de 25; respaldo 45 de 45 (P14 con cinco pasos), con el contenido igual al de la generación. El par S0 y S1 de P19 sube de 4,5 % a 7,4 % de diferencia en captura, por los flujos de conocimiento. `npm run respaldo` regenerado; `vista-previa/escenario.html` actualizado (1.150 kB). Contenido: 60 localizadores y 23 datos por verificar (antes 65 y 24).
- Pendientes:
  - Alejandro: revisar las capturas de M3 y los textos nuevos (lista en «Decisiones pendientes»).
  - Fuentes de las lentes aún sin localizador (Wezel et al. 2016 y 2020, Lamine et al., Padró et al., López-García, Levidow et al.) y año de Magrini et al.
  - 11.b: P13, P15, P21, P23, P24 y P25.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 11.b.

### 2026-11-30 · Etapa 11.b. Figura campesina, bloqueo del régimen y economía propia

- Estado: cerrada. Plan aprobado por Alejandro: la 11.b de la bitácora (seis paradas) se divide al abrir en 11.b (P13, P15 y P21, en la red de actores) y 11.c (P23, P24 y P25) (`PLAN.md`, etapa 11, «División»).
- Línea base: `npm run verificar` correcto al abrir (informe del 2026-11-30T04:02Z), sobre `838332e`; solo cambiaron el informe y tres capturas.
- Cotejos (Drive, texto en el directorio temporal y `rg`):
  - Res. 331 de 2024 (más de 10 MB; leída como texto con el conector): campesinado sujeto de derechos y de especial protección, con un particular relacionamiento con la tierra (art. 64 modificado por el Acto Legislativo 01 de 2023), en los considerandos (p. 1) y en el anexo (p. 29; también p. 44, reconocimiento del campesinado). Art. 6 (p. 6): territorialización de la política «con las territorialidades campesinas, como, las Zonas de Reserva Campesina, Territorios Campesinos Agroalimentarios…». Art. 3, num. 3 (p. 3): «producción, transformación y consumo» y «generación de formas de economía propia». Lineamiento 3 (anexo, p. 51) y estrategias 3.1, 3.2 y 3.5 (p. 52). En el anexo (p. 27), el objeto de las zonas de reserva campesina según la Ley 160 de 1994 y el Decreto 1777 de 1996. Marcas de página del texto: «Página N de 8» (resolución) y «Página | N» (anexo).
  - Decreto 1406 de 2023: el art. 2 adiciona al Decreto 1071 de 2015 el art. 2.14.23.3, con un subsistema de «delimitación, constitución y consolidación de zonas de reserva campesina» coordinado por el MADR; el art. 2.14.23.17 nombra los planes de desarrollo sostenible de las zonas de reserva campesina.
  - Magrini et al., sección «Transitions Are Embedded in Lock-In Situations»: cinco mecanismos de retornos crecientes de adopción (Arthur 1989), ilustrados para el paradigma agrícola convencional: learning by using; network externalities; scale economies and learning by doing; informational increasing returns; technological interrelatedness. La ficha de P15 nombraba el tercero solo como «economías de escala»; corregido. El año sigue por verificar (el archivo no lo trae).
- Hecho:
  - P13 (A5 y A6): zona de reserva campesina como cuarta figura, genérica, en la caja de `GUION.md` (x 0,62 a 0,80; z 0,10 a 0,45), con F2, F3, el acueducto y la escuela dentro. Entidad `zrc` en `territorio.json` con extensión y ancla del rótulo; `figuras.js` arma el contorno elíptico desde la extensión. Rótulo «Zona de reserva campesina · Campesinado, sujeto de derechos» (siete rótulos en P13). Ficha de 60 palabras con la figura propia del campesinado; notas con el art. 64, el Acto Legislativo 01 de 2023, el Decreto 1406 de 2023 y la Res. 331 (art. 6), y la pregunta por la tierra en H8. Fuentes `res331:considerandos, p. 1`, `res331:art. 6, p. 6`, `dec1406:art. 2.14.23.3`.
  - P15: módulo nuevo `src/actores/bloqueo.js` (capa `mecanismos_bloqueo`): lindero de F4, arcos de abastecimiento desde seis proveedores (F4 y cinco lotes de posición propuesta) hasta el ingenio, y cinco rótulos, uno por mecanismo, sobre el ingenio, F4, el abastecimiento, el plano y la ciudad. Leyenda «Abastecimiento del ingenio», «Actor del régimen» y «Lindero de propiedad»; leyenda de coberturas oculta. Cámara nueva sobre el ingenio. Fuente `magrini:sección «Transitions Are Embedded in Lock-In Situations»` en lugar de `magrini:verificar`.
  - P21 (A7): actor `organizacion_ladera` (organización comunitaria) con nodo entre F2 y F3 solo en S2 y S3; relación `economia_propia` (tipo comercio, capa nueva) con cinco enlaces; rótulo «Organización de familias · Transforma y vende, economía propia»; cuatro rótulos en el segundo paso, con cámara propia que encuadra de la ciudad a la ladera. Ficha con quién transforma y dónde queda el valor agregado; notas con el art. 3, num. 3, el lineamiento 3 y las estrategias 3.1, 3.2 y 3.5.
  - Lente ④ (P14): enciende las figuras territoriales, así que muestra la zona de reserva campesina; su rótulo «Territorios campesinos y étnicos» pasó de F3 a entre la zona y el resguardo, para no encimarse.
  - Validación: figuras con extensión y un rótulo por figura (`revisar-actores-contenido.mjs`); bloque `bloqueo` con cinco mecanismos, fincas, destino, proveedores, nota ilustrativa y fuente (`revisar-lentes-contenido.mjs`).
  - Verificación (`revisar-actores.mjs`, sin tocar `verificar.mjs`): P13 con cuatro figuras y el rótulo de la zona; P15 con su capa, cinco mecanismos con rótulo, un arco por proveedor, leyenda y leyenda de coberturas oculta; P21 con la organización, los enlaces de economía propia hasta un mercado y cuatro rótulos en el segundo paso. Captura nueva `bloqueo-P15.jpg`.
- Desvíos del plan: la revisión de P15 quedó en `revisar-actores.mjs` (ya mide capas, leyenda y rótulos) y no en un módulo `revisar-bloqueo.mjs`; el abastecimiento del ingenio se dibuja en `bloqueo.js` y no como relación de la red, porque la validación no admite enlaces de la red en S0 ni S1. El rótulo del acueducto se probó debajo de su marcador y chocaba con el del resguardo: quedó como estaba, sin encimarse con el de la zona.
- Presupuesto gráfico (capa sola, 1600×900): figuras territoriales 11,2 mil triángulos y 16 llamadas (antes 8,1 mil y 12); mecanismos de bloqueo 3,5 mil y 6; economía propia 1,7 mil y 6.
- Criterios de aceptación:
  - P13 con cuatro figuras territoriales y siete rótulos como máximo: cumplido (siete, sin encimarse).
  - P15 con dibujo propio y la fuente cotejada: cumplido.
  - P21, segundo paso, con la organización que transforma y vende y cuatro rótulos: cumplido.
  - Cero avisos de vocabulario: cumplido.
  - «P13 a P26 completas»: pendiente (11.c y etapa 12).
- Verificación: una primera corrida de cierre se detuvo a los cuatro minutos, al ver en el respaldo el cruce de rótulos de la lente ④ (corregido antes de seguir). La siguiente verificación de cierre dio dos fallas, las dos en P21 (la leyenda de doce entradas del sujeto plural cruzaba la ficha, que creció dos líneas, y la ficha no era legible a 1280×720 por esa superposición). Se acortó la ficha y se quitó `ley2046:art. 4` de sus fuentes (la definición sigue en las notas); medido sin solape en los dos pasos y en las dos ventanas. Segunda verificación de cierre correcta (informe del 2026-11-30T05:23Z, leído al terminar): cero errores de consola (los avisos de GL del renderizador por software ya estaban en la línea base) y cero solicitudes externas; 26 de 26 paradas con la cámara en su lugar; presentador 25 de 25; respaldo 45 de 45, con el contenido igual al de la generación; lente ④ con seis rótulos, sin encimarse. `npm run respaldo` regenerado; `vista-previa/escenario.html` actualizado (1.159 kB). Contenido: 59 localizadores y 23 datos por verificar (antes 60 y 23).
- Pendientes:
  - Alejandro: revisar las capturas `actores-P13.jpg`, `bloqueo-P15.jpg` y `actores-P21-2.jpg` y las decisiones de la 11.b (lista en «Decisiones pendientes»).
  - Año de Magrini et al.; fuentes de las lentes aún sin localizador.
  - 11.c: P23, P24 y P25.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 11.c.

### 2026-11-30 · Etapa 11.c. Medición y cierre

- Estado: cerrada. Plan aprobado por Alejandro (P23, P24 y P25 en una sesión, con la división 11.c.a y 11.c.b prevista si crecía; no hizo falta).
- Línea base: `npm run verificar` correcto al abrir (informe del 2026-11-30T08:40Z), sobre `9d94b22`.
- Cotejos (Drive y texto de la Res. 331 de la sesión anterior, con `rg`):
  - Mottet et al. (2020), TAPE: tabla 3, los diez elementos de la CAET (Diversity, Synergies, Efficiency, Recycling, Resilience, Culture and food tradition, Co-creation and sharing of knowledge, Human and social values, Circular and solidarity economy, Responsible governance) y sus índices; «Circular and solidarity economy»: productos y servicios vendidos localmente o en comercio justo; redes de productores, relación con los consumidores y presencia de intermediarios; sistema alimentario local. Tabla 4: criterios del paso 2 en cinco dimensiones; dimensión económica: productividad, ingreso y valor agregado.
  - Res. 331 de 2024: registro de iniciativas (anexo, p. 19; MADR-FAO 2024a): registros en 29 departamentos, Valle del Cauca 84 y Cauca 50; 714 iniciativas con 86.759 familias; sin registros en Amazonas, Guainía, San Andrés y Providencia y Vaupés porque la metodología implicaba acceso a internet. Líneas 1.1 (p. 48) y 1.6 (p. 49). Objetivo general (anexo, p. 47; igual al art. 4). IPPTA: definición en el art. 3, num. 8 (p. 4), y línea 2.2 (p. 50). Art. 7, Mesa Nacional de Agroecología (p. 6). Construcción participativa con las organizaciones sociales (anexo, p. 38): mejor respaldo para A9 que el art. 3, num. 3, que solo dice que la definición se ajustó de un taller de organizaciones.
- Hecho:
  - Escena de datos: `src/actores/escena.js` (extraída de `lentes.js`: fincas resaltadas con estilo, polígono y rótulos en ancla, entre anclas o en un punto). La usan las lentes, el bloqueo (sitio de los rótulos) y el bloque nuevo `escenas` de `actores.json`. Estilo `ippta` y entrada de leyenda «Instrumento predial (IPPTA)».
  - P23 (A8): panel de TAPE a la izquierda (`src/ui/tape.js`, `tape.css`, `contenido/medicion.json`): los diez elementos con «Economía circular y solidaria» resaltada y sus índices, la dimensión económica del paso 2, fuentes y la nota «Traducción propia. Sin puntajes: la finca no tiene medición». En la escena, F2 resaltada («Finca evaluada») y la capa `economia_propia` de la 11.b. Ficha de 58 palabras; fuentes `mottet:tabla 3`, `mottet:tabla 4` y `wezel2020:tabla 1, principio 7` (Romero et al. sigue en falta). La vista se corre a la derecha con el panel, como con la lente.
  - P24: capa `registro_iniciativas` con tres rótulos («84 registros en el Valle del Cauca», «50 registros en el Cauca», «714 iniciativas en 29 departamentos · 86.759 familias en el registro») y los límites administrativos. Fuentes `res331:anexo, p. 19` y líneas 1.1 y 1.6 con página, sin `verificar`.
  - P25 (A9): dos pasos. «Objetivo territorial»: S3, figuras territoriales con la zona de reserva campesina y el rótulo del objetivo general. «Instrumento predial»: el IPPTA sobre F2, sola. Ficha de 58 palabras que termina en «El instrumento predial solo no alcanza el objetivo territorial». Fuentes con página: anexo, p. 47 y p. 38; art. 6 y art. 7, p. 6; línea 2.2, p. 50.
  - Validación (`revisar-lentes-contenido.mjs`): escenas (capa, fincas, estilo, fuentes y rótulos con texto) y panel de TAPE (diez elementos distintos, uno resaltado, pasos, nota y fuentes); `medicion.json` entra en la lista de archivos (`scripts/lib/contenido.mjs`).
  - Verificación (`revisar-actores.mjs`): P23 con el panel visible, sin cruzar la ficha ni recortarse, F2 resaltada y la economía propia; P24 con el registro y los límites; P25 con las figuras y el objetivo en el primer paso y una sola finca en el segundo, sin el horizonte. El panel de TAPE cuenta como interfaz en los cruces de rótulos. Capturas `medicion-P23.jpg`, `registro-P24.jpg`, `cierre-P25-1.jpg` y `cierre-P25-2.jpg`.
- Desvíos del plan: el primer paso de P25 lleva las figuras territoriales y no el polígono de la red (juntos sumaban siete rótulos encimados); el rótulo del total nacional de P24 quedó sobre la sierra porque tapaba la etiqueta del Valle del Cauca; el panel de TAPE perdió el subtítulo y una frase del paso 2 porque se recortaba (comprobado sin recorte a 1600×900 y 1280×720). El rótulo del IPPTA va debajo de F2 (ver «Verificación»).
- Presupuesto gráfico (capa sola, 1600×900): registro de iniciativas y horizonte territorial sin triángulos (solo rótulos); IPPTA 1,3 mil y 2; finca evaluada de P23 con 2 llamadas (la resta da −17,2 mil triángulos porque, al apagar la capa, se cierra el panel de TAPE y la vista se recentra).
- Criterios de aceptación:
  - P23, P24 y P25 con dibujo propio y fuentes cotejadas: cumplido.
  - Siete rótulos como máximo, sin cruces con la ficha ni con los paneles: cumplido (P23 dos, P24 cinco, P25 cinco y uno).
  - Cero avisos de vocabulario: cumplido.
  - «P13 a P26 completas»: P26 queda para la etapa 12.
- Verificación: la primera verificación de cierre (informe del 09:21Z) dio una falla fuera de las paradas de la etapa: en la escena de la teoría de cambio, con C8 solo (efecto «IPPTA en una finca», capa `ippta`), el rótulo nuevo del IPPTA se encimaba con la etiqueta «Valle del Cauca» de los límites administrativos de P19. Se pasó debajo de F2 y su texto quedó en «Plan de acción con la familia» (definición del art. 3, num. 8). Segunda verificación de cierre correcta (informe del 2026-11-30T09:54Z, leído al terminar): cero errores de consola (avisos de GL del renderizador por software, como en la línea base) y cero solicitudes externas; 26 de 26 paradas con la cámara en su lugar; presentador 25 de 25; respaldo 46 de 46 (P25 con dos pasos), con el contenido igual al de la generación; C8 con cuatro rótulos sin encimarse. `npm run respaldo` regenerado; `vista-previa/escenario.html` actualizado (1.166 kB). Contenido: 57 localizadores y 22 datos por verificar (antes 59 y 23).
- Pendientes:
  - Alejandro: revisar las capturas de P23 a P25 y las decisiones de la 11.c (lista en «Decisiones pendientes»).
  - Romero et al. (2023) para MESMIS en Ayacucho; año de Magrini et al.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 12.

### 2026-11-30 · Etapa 12. Ficha de sesión, actividad y tarea

- Estado: cerrada. Plan aprobado por Alejandro (etapa completa en una sesión, con la división 12.a y 12.b prevista si crecía; no hizo falta).
- Línea base: `npm run verificar` correcto al abrir (informe del 2026-11-30T11:08Z), sobre `581f426`.
- Hecho:
  - Contenido (`paradas.json`, en `borrador`): A11, pregunta orientadora «¿Por qué la excelencia predial no produce por sí sola transición territorial?» en la ficha de sesión y en pantalla en P02 y P26; rótulos de los siete campos de la ficha de sesión; P01 con la secuencia de momentos en la ficha; P02 con los datos de partida (la pregunta pasa al rótulo superior); bloque `tarea` (A13) con la consigna en cuatro puntos y el producto; P19 con el bloque `actividad` (pregunta y secuencia sugerida) y notas con la respuesta esperada (regla V3) y la demostración sin C8 (A12); P26 con el retorno a la pregunta desde el modelo (regla V1 y condiciones de S3); `aviso_previo_minutos` de 0,5. Fuente `mieryteran:pp. 644 a 654` sumada a P19 y P26.
  - Vista principal: ficha de sesión y tarea a la izquierda, en el lugar de la botonera, con la vista corrida como con TAPE; pregunta en pantalla arriba al centro, entre el indicador de momento y la leyenda (detalle en «Qué hay construido»).
  - Presentador: la actividad se opera desde su vista (preajustes, interruptores, «Activar la siguiente» y diagrama), también con la tecla T en cualquier parada; alertas por momento: tiempo que queda, aviso a 30 s de la meta, meta cumplida, excedido y, con retraso acumulado, las saltables por delante. Las alertas solo informan; nunca cambian parada, escala ni cámara.
  - Validación (`scripts/lib/revisar-sesion-contenido.mjs`): campos de la ficha de sesión, preguntas entre signos, tarea con consigna y fuentes, una sola parada con `actividad` y en modo actividad, secuencia sin condiciones desconocidas ni repetidas y aviso previo menor que toda meta. `respaldo/notas.md` lleva la pregunta en pantalla, la ficha de sesión, la tarea y la secuencia.
  - Verificación: `revisar-actividad.mjs` (llamada desde la revisión de la teoría de cambio, porque `verificar.mjs` está en 300 líneas) revisa P01, P02, P26 y P19 con sus cuatro preajustes (paneles sin recortes ni cruces, rótulos fuera de ellos) y la demostración A12; `revisar-actividad-presentador.mjs` (desde la revisión del presentador) opera la actividad solo con clics en el presentador y cuenta los clics en la vista principal; las alertas se prueban con el reloj simulado. La botonera, el clic en una finca y el modo libre se revisan desde P02 (en P01 la ficha de sesión ocupa la botonera).
- Desvíos del plan: la ficha de sesión mide 21 rem (con 19 rem se recortaba 82 px a 1600×900) y P01 se alejó a 3.300 para dejar la maqueta entre el panel y la ficha; P01 cambia de título («Ficha y secuencia de la sesión») para no repetir el del panel.
- Presupuesto gráfico: paneles y pregunta en HTML, sin triángulos ni llamadas.
- Criterios de aceptación:
  - Recorrido M0 a M6 en un ensayo de 36 a 40 minutos: pendiente, ensayo de Alejandro con la vista del presentador (el guion suma 40 minutos y 37 sin las saltables P12, P15 y P23).
  - Actividad solo desde la vista del presentador: cumplido (39 de 39 pruebas del presentador; ningún clic en la vista principal durante la actividad).
  - Desde S3, apagar C8 deja S2 con la red visible: cumplido, desde el panel y desde el presentador (enlaces de comercio y polígono de la red visibles).
  - «P13 a P26 completas» (etapa 11): cumplido con P26.
- Verificación: la primera verificación de cierre (informe del 11:39Z) dio dos fallas del recorrido: la revisión de la botonera y la del modo libre pulsaban la botonera en P01, que ahora oculta la ficha de sesión. Se pasaron a P02 (misma cámara que tenía P01). Segunda verificación de cierre correcta (informe del 12:11Z, leído al terminar): cero errores de consola y cero solicitudes externas; 26 de 26 paradas; presentador 39 de 39; respaldo 46 de 46, con el contenido igual al de la generación. `npm run respaldo` regenerado; `vista-previa/escenario.html` actualizado. Contenido: 57 localizadores y 22 datos por verificar (sin cambio).
- Pendientes:
  - Alejandro: ensayo cronometrado de 36 a 40 minutos con las alertas; revisar las capturas `sesion-P01.jpg`, `pregunta-P02.jpg`, `tarea-P26.jpg`, `demostracion-P19.jpg` y `presentador-actividad.png`, y las decisiones de la 12 (lista en «Decisiones pendientes»).
  - Página de la Res. 331 con el área en producción alternativa y las escuelas agroecológicas (P02, sigue `verificar`).
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 13.

### 2026-11-30 · Etapa 13.a. Pantalla del MacBook Air y herramientas de la prueba guiada

- Estado: cerrada. División 13.a (en la nube) y 13.b (en el MacBook Air) propuesta al abrir la sesión y aprobada por Alejandro con el plan.
- Línea base: `npm run verificar` correcto al abrir (informe del 2026-11-30T14:39Z), sobre `225ed5a`; commit `6545fa6`.
- Hallazgo: toda la verificación corría en 16:9 y la pantalla del MacBook Air M1 es 16:10 (1440×900). En los 42 estados a 1440×900, cuatro tenían rótulos bajo un panel (P14 pasos 0, 3 y 4 y P21 paso 1): la cámara conservaba el ángulo vertical y en 16:10 la maqueta ocupaba más ancho. La letra de 1 rem mide 18 px a 1440×900 y llega a 14,4 px en un receptor a 720p si se comparte la pantalla completa (16 px con una pestaña 16:9).
- Hecho:
  - Encuadre: por debajo de 16:9 el ángulo vertical crece para conservar el ancho visible de 16:9 (`src/escena/escena.js`). En 16:10 la escena se dibuja como en una ventana 16:9 del mismo ancho, con 45 px más de mesa arriba y abajo. En 16:9 el ángulo sigue en 35°: capturas y respaldo sin cambio.
  - Recorrido de medición `#medicion=S` (`src/ui/medicion.js`, `src/escena/medida.js`): por estado, cuadros por segundo del vuelo y del reposo sin tope, peor cuadro y percentil 95, costo del cuadro con lectura de un píxel (mide el margen aunque la pantalla limite a 60), llamadas, triángulos, geometrías, texturas y memoria de JavaScript; bajo 45 en la calidad alta, remedición en media y liviana. Panel final con resumen (criterio de 45, mínimos y medianas, costo máximo, memoria, ventana, renderizador y letra en el receptor para pestaña y pantalla completa), tabla, «Copiar informe» y «Descargar informe» (`medicion-AAAA-MM-DD-HHMM.md`, sin red). Esc la detiene. Con `#medicion=` la detección de calidad no corre.
  - Recorrido automático `#recorrido=S` (`src/navegacion/automatico.js`): avanza solo con sus vuelos y S segundos por estado; otra tecla o un clic lo detienen (F y los atajos con modificadoras no). `#paradas=` limita los dos recorridos.
  - Verificación: revisión a 1440×900 de los 42 estados y P19 con el diagrama en S3 (paneles, rótulos, contraste AA y letra en el receptor; cuatro capturas simuladas del receptor, `receptor-*.jpg`, reducidas a 1152×720 y en JPEG 0,35) y de las herramientas (medición corta de P05 y P06, detención con Esc, recorrido automático de P01 a P03 y detención con una tecla). `revisarNavegacion` pasó de `verificar.mjs` (270 líneas) a `scripts/lib/revisar-navegacion.mjs`.
  - Protocolo de la 13.b en `verificacion/prueba-videoconferencia.md`: preparación, medición con y sin pantalla compartida, detección con umbral 30 y 45, legibilidad en el receptor en las formas A (pestaña) y B (pantalla completa) con los estados de letra más densa, solicitudes de red, video y tabla de resultados.
- Decisiones: conservar la letra en 16:10 y decidir con el receptor real qué se comparte; subirla a 20 px (1/45 de la altura) recortaría el diagrama de P19 196 px, dejaría rótulos bajo paneles en diez estados y reduciría la maqueta de P01 de 603 a 510 px (exploración al abrir la sesión). Umbral de la medición: 45 cuadros por segundo (criterio de la etapa); el de la detección al arrancar sigue en 30 hasta la 13.b.
- Desvíos del plan: el recorrido tiene 42 estados (el plan y esta bitácora decían 40, cifra anterior a los segundos pasos de P21 y P25).
- Presupuesto gráfico: sin geometría nueva. La medición dibuja sin tope solo mientras corre.
- Criterios de aceptación:
  - 13.a: cumplidos (detalle en `PLAN.md`, etapa 13, división): cero cruces, recortes y rótulos sobre paneles a 1440×900 (115 rótulos y 1774 textos en 43 estados); contraste mínimo 6,24; letra en el receptor 16,0 px con pestaña y 14,4 px con pantalla completa; herramientas verificadas; cero solicitudes externas.
  - Etapa 13 (45 cuadros por segundo compartiendo pantalla, texto legible en el receptor a 720p, cero solicitudes de red): pendientes de la 13.b.
- Verificación: cierre correcto (informe del 2026-11-30T16:11Z, leído al terminar): cero errores de consola y cero solicitudes externas en todas las vistas, también en las cuatro de las herramientas; 26 de 26 paradas; presentador y respaldo (46 de 46, contenido igual al de la generación) sin cambio. Cuatro capturas de 16:9 difieren de las anteriores solo en ruido de compresión (recuadros de pocos píxeles, ninguna diferencia mayor de 40 niveles); tres ya variaban en la línea base. Revisadas `receptor-P19-diagrama.jpg` (legible en la simulación) y `receptor-P01.jpg` (composición de 16:9 con más mesa). `vista-previa/escenario.html` actualizado. Contenido: 57 localizadores y 22 datos por verificar (sin cambio). La verificación tarda ahora unos 40 minutos en la nube.
- Pendientes:
  - Alejandro: prueba guiada de la 13.b con el protocolo; decisiones de la 13.a (lista en «Decisiones pendientes»).
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 13.b.

### 2026-12-07 · Etapa 14.a. Banco de respuestas para el jurado

- Estado: cerrada. La etapa indicada era la 13.b, que pide el MacBook Air. Alejandro eligió adelantar la parte de la 14 que no depende del ensayo; división 14.a (en la nube) y 14.b (después de la 13.b) registrada en `PLAN.md`, etapa 14, y aprobada con el plan. La sesión se reanudó tras un reinicio del proceso, con el plan ya escrito.
- Línea base: `npm ci` y `npm run verificar` correctos al abrir (informe del 2026-12-07T01:00Z), sobre `702a244`; commit `6cc93e6`. Capturas revisadas: `presentador.png` y `presentador-actividad.png` (el índice mide unas 150 px de alto: el banco va en el lugar del panel de la parada actual).
- Hecho:
  - Contenido: `contenido/respuestas.json` (archivo nuevo) con las ocho preguntas de `PLAN.md`, etapa 14: movimientos sociales en la teoría de cambio (R1, P19), excelencia predial (R2, P17), derogación de la Política 331 (R3, P19), S3 y bioeconomía (R4, P17), tierra en S3 (R5, P13), TECAM y APPA (R6, P13), rentabilidad (R7, P23) y agroindustria y régimen (R8, P21). Cada una con respuesta de 60 palabras como máximo, apoyo para quien presenta, parada de apoyo, fuentes con localizador y, si aplica, datos por verificar; todas en `borrador`. Clave nueva `dec780` (Decreto 780 de 2024, `falta`) en `fuentes.json`.
  - Cotejo en Google Drive (texto convertido en el directorio temporal y búsqueda con `rg`): Giraldo y Rosset (2018), pp. 4 (tabla 1), 7, 9, 11, 14 y 15; Mier y Terán et al. (2018), pp. 644, 645, 649, 652 a 654 (el acceso a la tierra está dentro del impulsor 8; en Brasil las políticas se revierten y la dependencia de la política pública debilita a los movimientos, p. 654); Res. 331, art. 3, num. 6, p. 3 (la economía popular y solidaria «trasciende la obtención de rentabilidad material»), anexo, pp. 29, 30 (Decreto 780 de 2024 y TECAM, art. 359 de la Ley 2294 de 2023) y 60 (delegados de TECAM y zonas de reserva campesina en la instancia departamental); Magrini et al. (régimen de conocimiento agrícola frente al de la bioeconomía basada en el conocimiento). Las APPA no aparecen en la Res. 331. «Bioeconomía» aparece también en Duarte et al. (2025), sin un pasaje útil para R4.
  - Validación: `scripts/lib/revisar-respuestas-contenido.mjs` (ids, pregunta entre signos, 60 palabras, fuentes, parada y estado), llamada desde `validar-contenido.mjs`; `respuestas` en `ARCHIVOS`.
  - Vista del presentador: botón «Respuestas (R)» en la barra y tecla R (no llega a la vista principal); el banco ocupa el lugar del panel de la parada actual, con una pregunta abierta a la vez, apoyo, datos por verificar, fuentes con su estado y «Ir a» la parada de apoyo (`src/presentador/respuestas.js`, `respuestas.css`; `elemento` e `itemsFuentes` exportados de `paneles.js`).
  - Respaldo: sección final «Banco de respuestas para el jurado» en `respaldo/notas.md` (`scripts/lib/notas.mjs`); la huella del respaldo incluye `respuestas.json` y la revisión del respaldo comprueba la sección y cada pregunta. `npm run respaldo` regenerado.
  - Verificación: cuatro pruebas nuevas del presentador (`scripts/lib/revisar-respuestas-presentador.mjs`): R abre el banco con ocho preguntas y fuente en cada una, una pregunta se abre, «Ir a» lleva las dos vistas a la parada sin clics en la principal y R lo cierra sin cambiar la vista principal. Captura `presentador-respuestas.png`.
- Decisiones: respuestas de 60 palabras como máximo, el límite de las fichas; R4 y R8 llevan argumentos de la clase apoyados en sus fuentes; R6 cita la Res. 331 para los TECAM y deja las APPA con `ley2294:verificar`, sin número de artículo en el texto.
- Desvíos del plan: ninguno.
- Presupuesto gráfico: sin cambio (el banco es HTML de la vista del presentador).
- Criterios de aceptación de la 14.a: cumplidos (detalle en `PLAN.md`, etapa 14, división). Los de la etapa 14 (cero fuentes pendientes en pantalla, cero fichas en borrador, ensayo de 36 a 40 minutos) quedan para la 14.b; «banco de respuestas con fuente en cada respuesta» queda cumplido, con dos fuentes por conseguir en R6.
- Verificación: cierre correcto (informe del 2026-12-07T01:29Z, leído al terminar): cero errores de consola y cero solicitudes externas; 26 de 26 paradas; presentador 43 de 43 (39 anteriores y 4 del banco); respaldo 46 de 46, contenido igual al de la generación y banco con 8 de 8 preguntas en `notas.md`. Seis capturas del respaldo difieren solo por la compresión. `vista-previa/escenario.html` actualizado. Contenido: 59 localizadores y 25 datos por verificar (antes 57 y 22: `dec780` y `ley2294` en R6, y los datos de R4 y R6).
- Pendientes:
  - Alejandro: revisar las ocho respuestas (lista en «Decisiones pendientes») y añadir a `Normative` la Ley 2294 de 2023 y el Decreto 780 de 2024; prueba guiada de la 13.b.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 13.b; después, 14.b.

### 2026-12-07 · Etapa 14.b.a. Cierre de las fuentes normativas

- Estado: cerrada. La etapa indicada era la 13.b, que pide el MacBook Air (sin equipo conectado a la sesión en la nube; en Drive no se añadieron la Ley 2294 ni el Decreto 780). Alejandro eligió adelantar de la 14.b solo las normas, para cuidar el cupo; división 14.b.a (en la nube) y 14.b.b (en el MacBook, después de la 13.b) registrada en `PLAN.md`, etapa 14, y aprobada con el plan.
- Línea base: `npm run verificar` correcto al abrir (informe del 2026-12-07T06:25Z), sobre `2f44263`; commit `638f822`. Siete capturas difieren solo por la compresión (máximo 11 niveles, ningún píxel por encima de 40).
- Hecho:
  - Cotejo en Google Drive (`Prueba Oral/Normative`, texto en el directorio temporal y búsqueda con `rg`):
    - Res. 331 de 2024. Anexo, p. 8: 4.617.116 ha de uso agrícola (ENA 2019), producción alternativa del 1,33 %, 61.435,70 ha (MADR, AICD, 2023). Anexo, p. 21: 104 escuelas en 28 departamentos, Cauca (16), Valle del Cauca (10) y Nariño (8). Art. 1, p. 2: adopción de la política. Anexo, pp. 40 y 41: definición del IPPTA (MADR, ADR, FAO, 2024). Estrategia 3.6, p. 53: incentivos para las compras públicas locales, con la nota sobre la Ley 2046. Lineamiento 3, pp. 51 a 53.
    - Ley 2046 de 2020. Art. 1: objeto, programas públicos de suministro de alimentos con participación de pequeños productores locales y de la ACFC. Art. 7, literal a: compra local mínima del 30 %.
    - Decreto 1406 de 2023. Art. 2.14.23.3, p. 5: subsistemas de delimitación, constitución y consolidación de zonas de reserva campesina y de ordenamiento territorial, segundo y tercero de la lista (sin numeración en la versión de Función Pública). Art. 2.14.23.16, p. 9: concertación en los departamentos (CONSEA).
    - La paginación del anexo se comprobó con dos localizadores ya cotejados (línea 1.1, p. 48; línea 2.2, p. 50).
  - Localizadores: P02 `res331:anexo, pp. 8 y 21`; S0 `res331:anexo, p. 8`; C8 `ley2046:art. 7, literal a` y `res331:estrategia 3.6, p. 53`; C10 `dec1406:art. 2.14.23.3`; H4 `ley2046:arts. 1 y 7, literal a`; MADR y ADR `res331:art. 1, p. 2` y `res331:anexo, pp. 40 y 41`; región `res331:lineamiento 3, pp. 51 a 53`, `ley2046:art. 7, literal a` y `dec1406:arts. 2.14.23.3 y 2.14.23.16`. Datos por verificar de P02 y C10 retirados. Cifras de P02 sin cambio (coinciden con la norma).
  - `npm run validar` (pendientes regenerados) y `npm run respaldo`: 46 de 46; cambian `P02.jpg` (línea de la fuente) y `P19-diagrama.jpg` (la fuente de H4 ocupa una línea más y cabe en el bloque de supuestos), y la línea de fuentes de P02 en `notas.md`.
- Decisiones: localizador por artículo en la Ley 2046 y en el Decreto 1406, con la forma que ya usa el contenido (`ley2046:art. 7, literal a`, `dec1406:art. 2.14.23.3`); por página del anexo en la Res. 331.
- Desvíos del plan: ninguno. Sin desajustes entre `GUION.md` y las normas en las diez referencias.
- Presupuesto gráfico: sin cambio (solo contenido).
- Criterios de aceptación de la 14.b.a: cumplidos (detalle en `PLAN.md`, etapa 14, división). Los de la etapa 14 siguen para la 14.b.b.
- Verificación: cierre correcto (informe del 2026-12-07T06:44Z, leído al terminar): cero errores de consola y cero solicitudes externas; 26 de 26 paradas con fuente; presentador 43 de 43; respaldo 46 de 46, contenido igual al de la generación y banco con 8 de 8 preguntas. Catorce capturas cambian. Ocho por la fuente nueva: los cuatro diagramas, `receptor-P19-diagrama.jpg` (H4), `paradas/P02.jpg`, `pregunta-P02.jpg` y `libre.jpg` (P02). Las demás, solo por la compresión. `vista-previa/escenario.html` actualizado. Contenido: 49 localizadores y 23 datos por verificar.
- Pendientes:
  - Alejandro: revisar los localizadores (lista en «Decisiones pendientes»); prueba guiada de la 13.b; añadir a `Normative` la Ley 2294 de 2023 y el Decreto 780 de 2024.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 13.b; después, 14.b.b.

### 2026-12-07 · Etapa 14.b.b.a. Localizadores de los artículos de Transition

- Estado: cerrada. La etapa indicada era la 13.b, que pide el MacBook Air (sin equipo conectado a la sesión en la nube). Alejandro eligió adelantar de la 14.b.b el cierre de los artículos de `Transition` que están en Drive; división 14.b.b.a (en la nube) y 14.b.b.b (en el MacBook, después de la 13.b) registrada en `PLAN.md`, etapa 14, y aprobada con el plan.
- Línea base: `npm run verificar` correcto al abrir (informe del 2026-12-07T13:24Z), sobre `f2f7560`; commit `6753697`. Once capturas difieren solo por la compresión (máximo 4 niveles, ningún píxel por encima de 40).
- Hecho:
  - Cotejo en Google Drive (`Prueba Oral/Transition`, descarga con el conector, texto en el directorio temporal y búsqueda con `rg`) de once artículos. Los archivos en markdown no marcan páginas: localizador por sección numerada o por título de sección.
    - Magrini et al. (2019): los cinco mecanismos de retornos crecientes de adopción (Arthur 1989), en la sección «Transitions Are Embedded in Lock-In Situations», iguales a los de la pantalla (situación de partida, ingenio y escala de región).
    - Padró et al. (2020): territorios agroecológicos y cambio de régimen (§1; S3 y L2); brecha metabólica entre sociedad y naturaleza (§2.1; región); el no retorno de las excretas humanas es «one of the main socio-metabolic rifts» del régimen (§2.3) y el fósforo es el cuello de botella, con el nitrógeno y el fósforo cuantificados (§5.1; P10 y arcos de nutrientes).
    - Wezel et al. (2016): definición de los territorios agroecológicos y tres dominios con actores en la sección «Transition toward agroecology territories», que remite los tres dominios a la fig. 1 (S3 y resultado final con `fig. 1`; P14 y L2 con la sección); matriz, corredores, polinizadores y control biológico en «Conservation of biodiversity and natural resources» (vereda y H3); actores y territorio en «Territory as a necessary concept for agroecology» (territorio).
    - Wezel et al. (2020): transición en una localización territorial y transiciones concurrentes en un mismo territorio (§5; L2).
    - Lamine et al. (2023): proyectos alimentarios territoriales (PAT) como gobernanza y arenas entre política, expertos y redes locales (§6; L1); biodistritos como herramienta de transición territorial y su definición como «geographical area» (§6 y §7; L2).
    - López-García y González de Molina (2021): brecha metabólica (§4), territorio y gobernanza territorial (§5) y sujeto social plural con alianzas territoriales (§6) (territorio, P14 y L3).
    - López-García et al. (2025): crítica de los enfoques lineales de cambio acumulativo (sección «Principles to guide participatory processes for transformative agroecological transitions»; advertencia de los escenarios y H7); proyecto territorial compartido y sujeto social plural (conclusiones; territorio, S3 y L3); estructuras de gobernanza multiactor y grupos de trabajo sobre el acceso a la tierra (sección «Co-production of policies (III)» y tabla 2; C10).
    - Levidow et al. (2023): desterritorialización y reterritorialización (§2.1; territorio, P14 y L4) y proximidades de los circuitos cortos (§2.2; territorio).
    - Duarte et al. (2025): tres frentes por escala (finca; comunidad y paisaje; regional y nacional) en la sección «Synthesizing the main findings».
    - Nehring et al. (2026): el Estado como mediador, compras públicas locales y escala en la sección «Why political economy matters for agroecology» (región).
    - Zollet (2022): organización social como elemento más vital del escalamiento territorial y mercados favorables como punto de entrada (§4 (3); H2).
  - Años: Magrini et al. (2019), capítulo 5 de Bergez, Audouin y Therond (eds.), Springer (doi 10.1007/978-3-030-01953-2_5); Padró et al. (2020), *Journal of Cleaner Production* 275 (doi 10.1016/j.jclepro.2020.124043). Ningún archivo marca el año; se tomó de la página del editor y del registro del artículo (búsqueda en la web). En `fuentes.json`, las dos fuentes pasan a `en carpeta`, con el año en `referencia` y `corta` y la procedencia en `nota`.
  - Localizadores: 33 referencias en `escalas.json` (9), `paradas.json` (P10 y P14), `escenarios.json` (advertencia, S3 y L1 a L4), `condiciones.json` (situación de partida, C10, H2, H3, H7 y resultado final), `actores.json` (ingenio) y `procesos.json` (nutrientes). Datos por verificar retirados: los cinco mecanismos de la situación de partida, el nitrógeno y el fósforo de P10 y el año de Magrini en R4; nota de la cita del contraste (`escenarios.json`) con el año cotejado.
  - Diagrama de P19: con los títulos completos, la fuente del resultado final y la de H3 alargaban el bloque de supuestos y H4 quedaba cortado al pie del panel (respaldo a 1920×1080). Resultado final con `wezel2016:fig. 1` y H3 con el título abreviado; H4 cabe con unos 30 px de margen.
  - `npm run validar` (pendientes regenerados) y `npm run respaldo`: 46 de 46.
- Decisiones: localizador por sección numerada (`§2.1`) o por título de sección entre comillas; título abreviado con puntos suspensivos si pasa de 50 caracteres o si no cabe en el diagrama de P19 (H3, H7), y la parte anterior a los dos puntos en «Co-production of policies (III)», como ya hacía R4; la fig. 1 de Wezel et al. (2016) para los tres dominios (S3 y resultado final), porque el texto la cita en ese pasaje (el archivo no reproduce la figura).
- Desvíos del plan: ninguno. Sin desajustes entre los textos en pantalla y los pasajes; ningún texto de ficha cambió.
- Presupuesto gráfico: sin cambio (solo contenido).
- Criterios de aceptación de la 14.b.b.a: cumplidos (33 referencias con localizador y sin desajustes; `magrini` y `padro` con año y `en carpeta`; datos de la situación de partida, P10 y R4 resueltos; `npm run validar` sin errores, con 16 localizadores y 20 datos por verificar; respaldo de 46 imágenes y verificación sin fallas).
- Verificación: `npm run verificar` correcto al cierre (informe del 2026-12-07T13:44Z): sin errores de consola, sin solicitudes externas y vista previa actualizada. La sesión se cerró con la verificación en curso; terminó en la sesión siguiente, que la registró (commit de cierre aparte). Cambian 24 capturas, entre ellas P10, P14, P15, las lentes y el diagrama, por las fuentes con localizador.
- Pendientes:
  - Alejandro: revisar los localizadores (lista en «Decisiones pendientes»); actualizar en `GUION.md`, sección 11, el año de Magrini (2019) y de Padró (2020), hoy «año por verificar»; prueba guiada de la 13.b; añadir a `Normative` la Ley 2294 de 2023 y el Decreto 780 de 2024.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 13.b; después, 14.b.b.b.

### 2026-12-07 · Etapa 14.b.b.b.a. Normas que faltan en la carpeta (bloqueada)

- Estado: bloqueada, sin cambios de contenido. La etapa indicada era la 13.b. Alejandro estaba en clase y pidió avanzar en otra etapa. Se aprobó con el plan adelantar de la 14.b.b.b las tres normas en `falta` que no están en Drive, cotejadas en su texto oficial en línea. División 14.b.b.b.a (en la nube) y 14.b.b.b.b (en el MacBook) registrada en `PLAN.md`, etapa 14.
- Línea base: la verificación de cierre de la 14.b.b.a seguía en curso al abrir la sesión. Terminó correcta (informe del 2026-12-07T13:44Z), sin errores de consola ni solicitudes externas, y se registró en su entrada (commit `12b7248`). Capturas revisadas: `diagrama-S3.jpg`, `paradas/P14.jpg` y `receptor-P19-diagrama.jpg`, sin defectos (H4 cabe al pie del diagrama).
- Hecho:
  - En Drive (carpeta «TC») no hay archivos nuevos desde el 2026-12-06 ni ninguna de las fuentes que faltan.
  - Texto oficial localizado en el Gestor Normativo de Función Pública (búsqueda en la web): Ley 2294 de 2023, `https://www.funcionpublica.gov.co/eva/gestornormativo/norma_pdf.php?i=209510`; Decreto 780 de 2024, `…/norma_pdf.php?i=242896`; Acto Legislativo 01 de 2023, `…/norma_pdf.php?i=213790` (con `norma.php?i=` en lugar de `norma_pdf.php?i=` se abre la versión en página web). Según la búsqueda, el art. 32 de la Ley 2294 modifica el art. 10 de la Ley 388 de 1997 y nombra las Áreas de Protección para la Producción de Alimentos. No se cotejó: el texto no se pudo leer.
  - Red del entorno «escenario-territorial» (aprobado por Alejandro en dos tarjetas): se añadieron `www.funcionpublica.gov.co` y `letsencrypt.org`. El primero ya no da 403, pero `curl` rechaza el certificado. El servidor envía un certificado de Let's Encrypt (YR1) con un intermedio de Sectigo, y la cadena no se puede verificar. Los navegadores la completan solos. El segundo host era para traer el intermedio auténtico. El clasificador de permisos denegó esa descarga y no se buscó otra forma de rodearlo. El agente de lectura web tampoco resuelve el host, ni antes ni después del cambio de red. El Senado y SUIN-Juriscol no están permitidos.
- Decisiones: no se cambia ningún texto ni estado de fuente sin el texto oficial. La vía que queda es la de la Ley 2046 y el Decreto 1406: PDF en `Normative`, descarga con el conector y `pdftotext`.
- Desvíos del plan: ninguno en el contenido. Sin el texto oficial, el punto 5 del plan aprobado deja las tres normas en `falta`.
- Presupuesto gráfico: sin cambio.
- Criterios de aceptación de la 14.b.b.b.a: pendientes (ninguno cumplido).
- Verificación: sin cambios de contenido ni de código. Vale la del cierre de la 14.b.b.a (informe del 2026-12-07T13:44Z).
- Pendientes:
  - Alejandro: abrir en el navegador las tres direcciones de `norma_pdf.php` (Ley 2294 de 2023, Decreto 780 de 2024 y Acto Legislativo 01 de 2023), guardar los PDF y subirlos a `Prueba Oral/Normative`. Si el navegador no los guarda en PDF, sirve la página `norma.php?i=` guardada como PDF. Opcional: quitar `letsencrypt.org` de la red del entorno, porque su uso quedó denegado (Configuración del entorno, Red).
  - Con los PDF en Drive, la 14.b.b.b.a se hace en la nube con el plan de esta sesión: arts. 32 y 359 de la Ley 2294, objeto y definición de los TECAM en el Decreto 780 (frente a R6) y art. 1 del Acto Legislativo (frente al rótulo «Campesinado, sujeto de derechos» y las notas de H8 y R5).
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 13.b; la 14.b.b.b.a en cuanto estén los PDF; después, la 14.b.b.b.b.

### 2026-12-07 · Etapa 13.b. Prueba guiada en el MacBook Air

- Estado: cerrada. Prueba guiada desde una sesión en la nube, sin equipo conectado a la sesión: Alejandro siguió `verificacion/prueba-videoconferencia.md` en el MacBook Air con Meet y pegó los informes. Plan aprobado al abrir. En Drive no había archivos nuevos: la 14.b.b.b.a sigue bloqueada.
- Línea base: `npm run verificar` correcto al abrir (informe del 2026-12-07T15:09Z), sobre `c82013e`; commit `f93831b`. Nueve capturas difieren solo por la compresión (máximo 8 niveles). Capturas revisadas: `receptor-P01.jpg` y `receptor-P19-diagrama.jpg`, sin defectos.
- Hecho:
  - Preparación: la carpeta local `Escenario_Territorial` no es un repositorio de git; Alejandro clonó la rama con `--depth 1` en `Prueba Oral/escenario-territorial` e instaló con `npm ci`.
  - Seis informes de `#medicion=3` en `verificacion/mediciones/` (detalle en la tabla «Resultados» del procedimiento):
    - 10:33, calidad alta, monitor externo de 2560×1080 (ventana de 2854×1068 y densidad ×1,4): pausas de hasta 70 s al pasar a Meet y salto del costo desde P16. No cuenta.
    - 10:57, calidad alta, pantalla del MacBook (1440×900): sin compartir, P01 a P16 a 60 en reposo, de 55 a 60 en vuelo y de 13 a 22 ms de costo; tras una pausa de 7,7 s en P17 (inicio del uso compartido), P18 a P26 entre 40 y 53 en reposo y de 25 a 35 ms.
    - 11:22, calidad alta, compartiendo desde el inicio (ventana de 1730×1055, zoom de Chrome al 80 % en el perfil de la UNAL): 24 estados y 23 vuelos bajo 45; costo mediano 29,5 ms; en media, el reposo vuelve a 60 en 23 de 24 estados.
    - 11:31, calidad media, compartiendo, zoom al 80 %: reposo mínimo 45,9 y un vuelo bajo 45 (P17, 42,6).
    - 11:45, calidad media, compartiendo, zoom al 100 % (ventana de 1384×844, con la barra de pestañas a un lado): criterio cumplido en reposo y en vuelo; reposo mínimo 59,7 (P02), vuelo mínimo 55,1 (P20), costo mediano 10,2 ms y máximo 11,8; memoria de 182 a 67 MB, sin fuga.
    - 11:59, calidad media, con las herramientas del desarrollador abiertas (ventana de 829×844). No cuenta.
  - Legibilidad (forma A, pestaña compartida): rótulos, fichas y paneles legibles en dos receptores unidos con otra cuenta, un teléfono (nítido) y un computador (algo más suave por la ampliación). Letra calculada en el receptor a 720p: 14,8 px.
  - Red: con el filtro `-domain:localhost` en la pestaña «Network», 0 de 9 solicitudes fuera de `localhost`.
  - `scripts/presentar.mjs`: la vista principal abre en `#calidad=media`, que persiste al navegar y al recargar; `npm run presentar -- --calidad=alta` (o `media`, `liviana`) la cambia y la terminal la informa. Con `#calidad=` en la dirección la detección no corre.
  - `verificacion/prueba-videoconferencia.md`: tabla de resultados, zoom al 100 %, pantalla del MacBook, herramientas cerradas, medición en `#medicion=3&calidad=media` y orden de los pasos (compartir primero, medir en la pestaña compartida y no cambiar de ventana).
- Decisiones: calidad media por defecto en `npm run presentar`, aprobada por Alejandro, porque el día de la prueba siempre se comparte pantalla. Según los resultados, y abiertas a revisión de Alejandro: forma A (pestaña compartida), letra en 16:10 sin cambio y umbral de la detección sin cambio (30). La forma B y la detección no se probaron: la forma B no se usa, y con la alta compartiendo P01 midió 54,7 en reposo, sobre los umbrales de 30 y de 45, así que la detección no habría bajado la calidad.
- Desvíos del plan: el video con `#recorrido=6` pasa a la 14.b.b.b.b. La medición sin compartir completa no se repitió: vale la mitad sin compartir del informe de las 10:57.
- Presupuesto gráfico: sin cambio en la escena. En la calidad media el dibujo va a ×1 y el cuadro cuesta 10 ms compartiendo pantalla en el MacBook Air.
- Criterios de aceptación de la etapa 13: cumplidos (45 cuadros por segundo o más compartiendo pantalla, en la calidad media; texto legible en el receptor; cero solicitudes externas). Pendiente de la 13.b: el video, que pasa a la 14.b.b.b.b.
- Verificación: `npm run verificar` correcto al cierre (informe del 2026-12-07T17:20Z): sin errores de consola, sin solicitudes externas (9 en total) y vista previa actualizada. Cuatro capturas difieren solo por la compresión (máximo 11 niveles). En la nube los cuadros por segundo no son representativos; valen los informes del MacBook Air.
- Pendientes:
  - Alejandro: video del recorrido con `#recorrido=6&calidad=media` (14.b.b.b.b); subir a `Prueba Oral/Normative` los tres PDF de la 14.b.b.b.a; opcional, confirmar el reparto de la caña cercana en la calidad media (P06).
  - Lista de chequeo del día (14.b.b.b.b, `PLAN.md`): pantalla del MacBook sin monitor externo, zoom de Chrome al 100 %, `npm run presentar` (calidad media), herramientas del desarrollador cerradas, pestaña compartida y ventana flotante de Meet apartada de la maqueta.
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: la 14.b.b.b.a en cuanto estén los PDF; después, la 14.b.b.b.b en el MacBook Air.

### 2026-12-09 · Etapa 14.b.b.b.a. Ley 2294, Decreto 780 y Acto Legislativo 01 de 2023

- Estado: cerrada. Sesión en la nube abierta el 2026-12-08, con la etapa bloqueada (sin archivos nuevos en Drive). La búsqueda en línea no sirvió: el contenedor no llega a `sidn.ramajudicial.gov.co` (rechazo del proxy) y el lector web no resuelve ese host, `www.minambiente.gov.co` ni `www.ambitojuridico.com`. Alejandro subió a `Normative` la Ley 2294 y el Decreto 780 en markdown, y el Acto Legislativo en PDF (entregado primero en la sesión; el de Drive es el mismo archivo, 71.174 bytes). Rige el plan aprobado el 2026-12-07.
- Línea base: `npm run verificar` correcto al abrir (informe del 2026-12-08T23:58Z), sobre `fd402a8`; commit `74e37e5`. El contenedor se reinició durante la sesión, sin pérdida (la línea base ya estaba en la rama).
- Hecho:
  - Cotejo:
    - Ley 2294 de 2023 (texto compilado con notas de vigencia; Diario Oficial 52.400): el art. 32 modifica el art. 10 de la Ley 388 de 1997, y su num. 2 (determinantes de nivel 2) nombra las APPA, declaradas por el MADR con criterios de la UPRA. El art. 359 ordena un plan para las territorialidades campesinas, entre ellas los TECAM. R6 («provienen del Plan Nacional de Desarrollo 2022-2026») coincide.
    - Sentencia C-364 de 2026 (comunicado 34 de la Corte Constitucional, 9 y 11 de noviembre de 2026, y nota de vigencia del art. 32): aparte de las APPA condicionalmente exequible. Condiciones: concertación obligatoria con los municipios y sus concejos; atención a los planes de ordenamiento; la declaración solo delimita el área, su destinación y las actividades incompatibles, y el régimen detallado de usos queda en los concejos. Rige hacia el futuro, también para las APPA en trámite.
    - Decreto 780 de 2024 (Función Pública): adiciona el título 26 a la parte 14 del libro 2 del Decreto 1071 de 2015; objeto en el art. 2.14.26.1.1 (desarrollo del art. 359 de la Ley 2294) y definición de los TECAM en el art. 2.14.26.1.3 (permanencia en el territorio, soberanía alimentaria y agroecología, entre otros fines). R6 coincide.
    - Acto Legislativo 01 de 2023 (5 de julio; Función Pública): el art. 1 modifica el art. 64 de la Constitución. Inciso 1: acceso progresivo a la propiedad de la tierra del campesinado y de los trabajadores agrarios, individual o asociativo. Inciso 2: «El campesinado es sujeto de derechos y de especial protección». Coinciden el rótulo «Campesinado, sujeto de derechos» (P13), R5 y la nota de H8.
  - Contenido: `ley2294`, `dec780` y `al012023` en `en carpeta`, con referencia completa y archivo; fuente nueva `c3642026`. R6: `dec780:art. 2.14.26.1.3`, `ley2294:art. 32` y `c3642026:§2`, apoyo con las tres normas y la sentencia, sin datos por verificar y con la respuesta sin cambio. R5: `al012023:art. 1` en las fuentes y apoyo con el texto del art. 64. H8: nota con el Acto Legislativo; fuentes del diagrama sin cambio. Figuras territoriales (`actores.json`): `al012023:art. 1`, que no se muestra en pantalla.
  - Validación (`scripts/lib/revisar-textos.mjs`): la regla de la precaución 4 («APPA» y «1406» en un mismo elemento) trataba todo `fuentes.json` como un solo elemento; ahora cada fuente es uno. «APPA» y «1406» en una misma fuente siguen dando error (comprobado).
  - `npm run validar`: 14 localizadores, 18 datos por verificar y 5 fuentes en falta. `npm run respaldo`: 46 de 46; cambian solo `respaldo/notas.md` (R5 y R6) e `index.html`.
- Decisiones: la sentencia va en el apoyo de R6, porque la respuesta ya tiene 60 palabras; H8 conserva la Res. 331 en el diagrama de P19 para no alargar el bloque de supuestos (en la 14.b.b.a, H4 quedó a 30 px del pie). Los demás archivos nuevos de `Normative` (proyectos de resolución que derogan APPA en Córdoba y Tolima, proyecto de ley 075 de 2026, leyes 160 de 1994 y 1152 de 2007) no se leyeron ni se usan. El archivo «C-364 de 2026 – Relatoria ANCP-CCE» es un concepto de Colombia Compra Eficiente sobre contratos de comodato, sin relación con la sentencia.
- Desvíos del plan: fuente nueva `c3642026` y ajuste de la regla de la precaución 4, necesario para nombrar las APPA en la fuente de la Ley 2294.
- Presupuesto gráfico: sin cambio (solo contenido).
- Criterios de aceptación de la 14.b.b.b.a: cumplidos (tres normas en `en carpeta` con referencia completa; R6 con localizador por artículo y sin datos por verificar; `npm run validar` sin errores, con 14 localizadores, 18 datos por verificar y 5 fuentes en falta; respaldo de 46 imágenes y verificación sin fallas).
- Verificación: `npm run verificar` correcto al cierre (informe del 2026-12-09T00:36Z): sin errores de consola, sin solicitudes externas (9 en total) y vista previa actualizada. Nueve capturas difieren solo por la compresión (ningún píxel por encima del 16 %). La verificación se reinició una vez, a los 81 s, para incluir la nota corregida de `c3642026`. El informe marca la huella del respaldo distinta del contenido, porque las notas de `c3642026` y `al012023` (`fuentes.json`, sin efecto en pantalla) cambiaron después de generarlo; el respaldo se regeneró tras la verificación, con las mismas 46 imágenes.
- Pendientes:
  - Alejandro: borrar de `Prueba Oral/Normative` el archivo de Colombia Compra Eficiente; actualizar `GUION.md` (precaución 4: el art. 32 de la Ley 2294 sí trata las APPA, en el num. 2 del art. 10 de la Ley 388, con la Sentencia C-364 de 2026; sección 11: `ley2294` y `al012023` en carpeta, `dec780` y `c3642026`); decidir si la sentencia entra en la respuesta de R6 y si H8 cita el Acto Legislativo en el diagrama.
  - Para cerrar las demás fuentes en la 14.b.b.b.b, subir a Drive: León-Sicard (2021) (pasajes de H3 y C9), Calle et al. (2022), cap. 11 (P06 y capa de 1957), Cleves-Leguízamo et al. (2017) (P05 y escala de finca), Romero et al. (2023) (P23, F2 y ladera), Sánchez de Prager (2018) (P07 y suelo del lote) y una fuente citable de REDMAC (P18, P20, S2, H2 y actores). Anderson et al. (2019) y León-Sicard et al. (2015) no se usan en pantalla. Los libros, por capítulos (el conector no descarga más de 10 MB).
- Consumo aproximado (/cost): no disponible en la sesión en la nube.
- Siguiente: Etapa 14.b.b.b.b en el MacBook Air.

## Plantilla de entrada

```
### AAAA-MM-DD · Etapa N. Nombre

- Hecho:
- Decisiones:
- Criterios de aceptación: cumplidos / pendientes (cuáles)
- Verificación: resultado de npm run verificar (errores, fps, solicitudes externas)
- Pendientes:
- Consumo aproximado (/cost):
- Siguiente:
```
