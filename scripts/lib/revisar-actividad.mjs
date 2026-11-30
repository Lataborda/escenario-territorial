// Revisión de la etapa 12 en la vista principal: ficha de sesión (P01), pregunta orientadora (P02 y P26), tarea
// auténtica (P26) y pregunta de la actividad (P19, con los cuatro preajustes); paneles dentro de la ventana, sin
// recortes ni cruces con la ficha, la leyenda u otros paneles, y rótulos de escena fuera de ellos. Demostración final
// de la actividad (ajuste A12): desde el preajuste S3, apagar C8 deja S2 con la red visible. La llama revisar-reglas.mjs
// en su misma página (#captura=1, 1600×900), después de la teoría de cambio.
import path from 'node:path';
import { irPorHash } from './revisar-paradas.mjs';

const PARADAS = ['P01', 'P02', 'P26', 'P19']; // P19 al final: los preajustes y la demostración siguen en ella
const ORIENTADORA = 'excelencia predial'; // ajuste A11
const ACTORES_TAREA = 'actores del territorio'; // ajuste A13
const CONDICION_DEMOSTRACION = 'C8'; // ajuste A12
const CAPAS_RED = ['red_mercados', 'poligono_red']; // capas del estado
const ESCENA_RED = ['enlaces_comercio', 'poligono_red']; // sus grupos en la escena (window.escenario.actores().capas)

function leer(escenaRed) {
  for (let k = 0; k < 2; k++) window.escenario.dibujarCuadro();
  const caja = (x) => x.getBoundingClientRect();
  const cruzan = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  const visibles = (sel) => [...document.querySelectorAll(sel)].filter((x) => !x.hidden && x.offsetParent !== null);
  const nuevos = visibles('.lente.sesion, .lente.tarea, .pregunta');
  const otros = visibles('.ficha, .momentos, .botonera, .lente:not(.sesion):not(.tarea), .condiciones, .columna-derecha > *');
  const rotulos = visibles('.rotulos-flujos > *, .rotulos-finca > *').map(caja);
  const panel = (sel) => {
    const x = visibles(sel)[0];
    return x ? { texto: x.textContent, recorte: x.scrollHeight - x.clientHeight } : null;
  };
  const e = window.escenario.estado();
  const actores = window.escenario.actores()?.capas ?? {};
  return {
    parada: e.parada,
    modo: e.modo,
    escenario: e.escenario,
    condiciones: e.condiciones,
    capas: e.capas,
    sesion: panel('.lente.sesion'),
    campos: visibles('.sesion-campo').length,
    tarea: panel('.lente.tarea'),
    puntos: visibles('.tarea-punto').length,
    pregunta: visibles('.pregunta').map((x) => ({ tipo: x.dataset.tipo, texto: x.querySelector('.pregunta-texto').textContent }))[0] ?? null,
    botonera: visibles('.botonera').length > 0,
    cruces: nuevos.flatMap((a) => otros.filter((b) => cruzan(caja(a), caja(b))).map((b) => `${a.className} × ${b.className}`)),
    fuera: nuevos.filter((x) => {
      const r = caja(x);
      return r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight;
    }).length,
    rotulosSobre: rotulos.filter((r) => nuevos.some((x) => cruzan(r, caja(x)))).length,
    red: escenaRed.map((c) => Boolean(actores[c]?.visible)),
  };
}

export async function revisarActividad(pagina, { dirCapturas, datos, motor }) {
  const p = datos.paradas;
  const actividad = p.paradas.find((x) => x.actividad).actividad;
  const r = { paradas: [], preajustes: [], capturas: [], esperadas: { orientadora: p.ficha_sesion.pregunta_orientadora, actividad: actividad.pregunta } };
  const captura = async (nombre) => {
    await pagina.screenshot({ path: path.join(dirCapturas, nombre), type: 'jpeg', quality: 82 });
    r.capturas.push(nombre);
  };
  const nombres = { P01: 'sesion-P01.jpg', P02: 'pregunta-P02.jpg', P19: 'actividad-P19.jpg', P26: 'tarea-P26.jpg' };
  for (const id of PARADAS) {
    await irPorHash(pagina, id);
    r.paradas.push(await pagina.evaluate(leer, ESCENA_RED));
    await captura(nombres[id]);
  }
  // P19: la pregunta y los rótulos de cada preajuste; el diagrama oculta la pregunta.
  for (const id of motor.preajustes) {
    await pagina.click(`.cond-preajuste[data-preajuste="${id}"]`);
    r.preajustes.push({ id, ...(await pagina.evaluate(leer, ESCENA_RED)) });
  }
  await pagina.keyboard.press('d');
  r.conDiagrama = (await pagina.evaluate(leer, ESCENA_RED)).pregunta;
  await pagina.keyboard.press('d');
  // Demostración A12: S3 y luego C8 apagada desde el panel.
  const s3 = motor.preajustes.find((id) => motor.evaluar(motor.preajuste(id)).escenario === 'S3');
  await pagina.click(`.cond-preajuste[data-preajuste="${s3}"]`);
  r.antes = await pagina.evaluate(leer, ESCENA_RED);
  await pagina.click(`.cond-interruptor[data-condicion="${CONDICION_DEMOSTRACION}"]`);
  r.despues = await pagina.evaluate(leer, ESCENA_RED);
  r.esperado = motor.evaluar(motor.preajuste(s3).filter((c) => c !== CONDICION_DEMOSTRACION));
  await captura('demostracion-P19.jpg');
  return r;
}

export function fallasActividad(r) {
  if (!r) return ['Ficha de sesión y actividad: sin datos'];
  const f = [];
  const falla = (texto) => f.push(`Etapa 12: ${texto}`);
  const de = (id) => r.paradas.find((x) => x.parada === id) ?? {};
  const [p01, p02, p19, p26] = ['P01', 'P02', 'P19', 'P26'].map(de);
  if (!p01.sesion || p01.campos < 7 || !p01.sesion.texto.includes(ORIENTADORA) || p01.botonera) falla(`P01 sin la ficha de sesión completa (${p01.campos ?? 0} campos, pregunta orientadora ${p01.sesion?.texto.includes(ORIENTADORA) ? 'sí' : 'no'}, botonera ${p01.botonera ? 'visible' : 'oculta'})`);
  for (const [id, x] of [['P02', p02], ['P26', p26]]) {
    if (x.pregunta?.tipo !== 'orientadora' || x.pregunta.texto !== r.esperadas.orientadora || !x.pregunta.texto.includes(ORIENTADORA)) falla(`${id} sin la pregunta orientadora en pantalla`);
  }
  if (!p26.tarea || !p26.tarea.texto.includes(ACTORES_TAREA) || p26.botonera) falla(`P26 sin la tarea auténtica con «${ACTORES_TAREA}»`);
  if (p19.modo !== 'actividad' || p19.pregunta?.tipo !== 'actividad' || p19.pregunta.texto !== r.esperadas.actividad) falla('P19 sin la pregunta de la actividad');
  if (p02.sesion || p02.tarea || p19.sesion || p19.tarea || p01.tarea || p26.sesion) falla('panel de sesión o de tarea fuera de su parada');
  for (const x of [...r.paradas, ...r.preajustes]) {
    const donde = x.id ? `P19 con ${x.id}` : x.parada;
    if (x.cruces.length || x.fuera) falla(`${donde}: paneles cruzados (${x.cruces.join('; ')}) o fuera de la ventana (${x.fuera})`);
    if ((x.sesion?.recorte ?? 0) > 1 || (x.tarea?.recorte ?? 0) > 1) falla(`${donde}: panel recortado`);
    if (x.rotulosSobre) falla(`${donde}: ${x.rotulosSobre} rótulos de escena sobre los paneles nuevos`);
    if (x.id && x.pregunta?.tipo !== 'actividad') falla(`${donde}: sin la pregunta de la actividad`);
  }
  if (r.conDiagrama) falla('la pregunta sigue visible con el diagrama abierto');
  const d = r.despues;
  if (r.antes.escenario !== 'S3') falla(`demostración: el preajuste deja ${r.antes.escenario} (se espera S3)`);
  if (d.escenario !== 'S2' || d.escenario !== r.esperado.escenario || d.condiciones.includes(CONDICION_DEMOSTRACION)) falla(`demostración: sin ${CONDICION_DEMOSTRACION} queda ${d.escenario} (se espera S2)`);
  if (!CAPAS_RED.every((c, i) => d.capas.includes(c) && d.red[i])) falla(`demostración: la red no permanece visible (${CAPAS_RED.map((c, i) => `${c} ${d.red[i] ? 'visible' : 'oculta'}`).join(', ')})`);
  return f;
}

const si = (v) => (v ? 'sí' : 'no');

export function seccionActividad(r) {
  if (!r) return ['', '### Ficha de sesión, actividad y tarea (etapa 12)', '', '- Sin datos'];
  const filas = r.paradas.map((x) => `| ${x.parada} | ${x.sesion ? `sí (${x.campos} campos)` : 'no'} | ${x.pregunta ? x.pregunta.tipo : 'no'} | ${x.tarea ? `sí (${x.puntos} puntos)` : 'no'} | ${x.cruces.length} | ${x.rotulosSobre} |`);
  const d = r.despues;
  return [
    '',
    '### Ficha de sesión, actividad y tarea (etapa 12)',
    '',
    '| Parada | Ficha de sesión | Pregunta | Tarea | Cruces de paneles | Rótulos sobre paneles |',
    '|---|---|---|---|---|---|',
    ...filas,
    '',
    `- P19 con los preajustes: pregunta de la actividad en ${r.preajustes.filter((x) => x.pregunta?.tipo === 'actividad').length} de ${r.preajustes.length}; rótulos sobre los paneles ${r.preajustes.map((x) => `${x.id} ${x.rotulosSobre}`).join(', ')}; la pregunta se oculta con el diagrama: ${si(!r.conDiagrama)}`,
    `- Demostración (A12): ${r.antes.escenario} con ${r.antes.condiciones.length} condiciones; sin ${CONDICION_DEMOSTRACION}, ${d.escenario} (motor: ${r.esperado.escenario}); red visible: ${CAPAS_RED.map((c, i) => `${c} ${si(d.red[i])}`).join(', ')}`,
    `- Presupuesto gráfico: paneles y pregunta en HTML (cero triángulos)`,
    `- Capturas: ${r.capturas.map((c) => `\`capturas/${c}\``).join(', ')}`,
  ];
}
