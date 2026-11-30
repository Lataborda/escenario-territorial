// Herramientas de la prueba guiada (etapa 13.a), en la vista compilada sin #captura (vuelos reales): recorrido de medición
// corto (#medicion=, src/ui/medicion.js) con su panel y la descarga del informe; detención con Esc; recorrido automático del
// video (#recorrido=, src/navegacion/automatico.js) hasta el último estado y detenido con una tecla. Con SwiftShader los
// cuadros por segundo quedan bajo el umbral: la medición debe remedir en las calidades media y liviana.
import { readFile } from 'node:fs/promises';
import { revisarPagina } from './revisar-pagina.mjs';
import { pausarDibujo } from './revisar-paradas.mjs';

const MEDICION = { paradas: 'P05,P06', esperados: ['P05.0', 'P05.1', 'P05.2', 'P06.0'], segundos: 0.3 };
const VIDEO = { paradas: 'P01,P02,P03', esperados: ['P01.0', 'P02.0', 'P03.0', 'P03.1', 'P03.2', 'P03.3'], segundos: 0.2 };
const ESPERA_MS = 600000;
const NUMERO = (x) => Number.isFinite(x) && x > 0;

const fin = (pagina) =>
  pagina.waitForFunction(() => window.escenario.automaticos() && window.escenario.automaticos().estado !== 'en curso', null, {
    timeout: ESPERA_MS,
    polling: 500,
  });

const leer = (pagina) =>
  pagina.evaluate(() => {
    const d = window.escenario.automaticos();
    const e = window.escenario.estado();
    const panel = document.querySelector('.medicion');
    const caja = panel && !panel.hidden ? panel.getBoundingClientRect() : null;
    return {
      ...d,
      calidad: e.calidad,
      medicionEstado: e.medicion,
      parada: `${e.parada}.${e.paso}`,
      panel: caja && {
        dentro: caja.left >= 0 && caja.top >= 0 && caja.right <= innerWidth && caja.bottom <= innerHeight,
        filas: panel.querySelectorAll('tbody tr').length,
        botones: [...panel.querySelectorAll('button')].map((b) => b.textContent),
      },
    };
  });

// Medición completa de dos paradas: filas, remedición, calidad restaurada, panel y descarga.
async function medicionCorta(pagina) {
  const descarga = pagina.waitForEvent('download', { timeout: ESPERA_MS });
  await fin(pagina);
  const d = await leer(pagina);
  // Sin ciclo de dibujo la página atiende el clic de inmediato (SwiftShader tarda casi un segundo por cuadro).
  await pausarDibujo(pagina);
  await pagina.click('.medicion-boton:has-text("Descargar informe")');
  const archivo = await descarga;
  const contenido = await readFile(await archivo.path(), 'utf8');
  const filas = d.filas ?? [];
  return {
    estado: d.estado,
    visitados: d.recorrido?.visitados ?? [],
    filas: filas.length,
    numeros: filas.every((f) => NUMERO(f.alta?.cps) && NUMERO(f.alta?.costo?.media) && NUMERO(f.alta?.llamadas) && NUMERO(f.alta?.triangulos)),
    remedidas: filas.filter((f) => NUMERO(f.media?.cps) && NUMERO(f.liviana?.cps)).length,
    vuelos: filas.filter((f) => f.vuelo).map((f) => `${f.parada}.${f.paso}`),
    calidad: d.calidad,
    medicionEstado: d.medicionEstado,
    panel: d.panel,
    archivo: archivo.suggestedFilename(),
    descargaIgual: contenido === d.markdown,
    filasInforme: (d.markdown ?? '').split('\n').filter((l) => /^\| P\d\d/.test(l)).length,
    resumen: d.resumen && { reposo: d.resumen.reposo, costo: d.resumen.costo, criterio: d.resumen.criterio, letra: d.resumen.equipo?.letraPestana },
  };
}

// Esc durante la medición del primer estado: termina ese estado, se detiene y muestra el panel.
async function medicionDetenida(pagina) {
  await pagina.waitForFunction(() => (window.escenario.automaticos()?.recorrido?.indice ?? -1) >= 0, null, { timeout: ESPERA_MS });
  await pagina.keyboard.press('Escape');
  await fin(pagina);
  const d = await leer(pagina);
  return { estado: d.estado, filas: d.filas?.length ?? 0, calidad: d.calidad, medicionEstado: d.medicionEstado, panel: Boolean(d.panel) };
}

async function video(pagina) {
  await fin(pagina);
  const d = await leer(pagina);
  return { estado: d.estado, visitados: d.recorrido?.visitados ?? d.visitados, parada: d.parada };
}

// Cualquier tecla detiene el video (aquí, la tecla A de las anclas, sin efecto en el recorrido).
async function videoDetenido(pagina) {
  await pagina.waitForFunction(() => (window.escenario.automaticos()?.indice ?? -1) >= 0, null, { timeout: ESPERA_MS });
  await pagina.keyboard.press('a');
  await fin(pagina);
  const d = await leer(pagina);
  return { estado: d.estado, visitados: d.visitados, parada: d.parada };
}

export async function revisarVideoconferencia(navegador, url, { origen }) {
  const abrir = (hash, extra) => revisarPagina(navegador, `${url}${hash}`, { origen, extra });
  const vistas = {
    medicion: await abrir(`#medicion=${MEDICION.segundos}&paradas=${MEDICION.paradas}`, medicionCorta),
    medicionDetenida: await abrir(`#medicion=${MEDICION.segundos}&paradas=${MEDICION.paradas}`, medicionDetenida),
    video: await abrir(`#recorrido=${VIDEO.segundos}&paradas=${VIDEO.paradas}`, video),
    videoDetenido: await abrir(`#recorrido=30&paradas=${VIDEO.paradas}`, videoDetenido),
  };
  return { vistas, ...Object.fromEntries(Object.entries(vistas).map(([k, v]) => [k, v.extra])) };
}

const igual = (a = [], b = []) => a.length === b.length && a.every((x, i) => x === b[i]);

export function fallasVideoconferencia(r) {
  if (!r) return ['Herramientas de la prueba guiada: sin resultados'];
  const f = [];
  const m = r.medicion;
  if (!m || m.estado !== 'terminado' || !igual(m.visitados, MEDICION.esperados)) f.push('Medición: no recorre los estados pedidos hasta el final');
  else {
    if (m.filas !== MEDICION.esperados.length || !m.numeros) f.push('Medición: filas incompletas o cifras no válidas');
    if (m.remedidas !== m.filas) f.push('Medición: no remide en las calidades media y liviana bajo el umbral');
    if (m.calidad !== 'alta' || m.medicionEstado !== null) f.push('Medición: no restaura la calidad o deja el dibujo sin tope');
    if (!m.panel?.dentro || m.panel.filas !== m.filas) f.push('Medición: panel final ausente, fuera de la ventana o sin todas las filas');
    if (!/^medicion-\d{4}-\d{2}-\d{2}-\d{4}\.md$/.test(m.archivo ?? '') || !m.descargaIgual || m.filasInforme !== m.filas) f.push('Medición: la descarga no entrega el informe completo');
    if (!m.vuelos.includes(MEDICION.esperados[0])) f.push('Medición: no mide el vuelo hacia el primer estado');
  }
  const d = r.medicionDetenida;
  if (!d || d.estado !== 'detenido' || d.filas < 1 || d.filas >= MEDICION.esperados.length || d.calidad !== 'alta' || d.medicionEstado !== null || !d.panel) {
    f.push('Medición: Esc no la detiene con el panel y la calidad restaurada');
  }
  if (!r.video || r.video.estado !== 'terminado' || !igual(r.video.visitados, VIDEO.esperados)) f.push('Recorrido automático: no recorre los estados en orden hasta el último');
  if (!r.videoDetenido || r.videoDetenido.estado !== 'detenido' || r.videoDetenido.visitados.length >= VIDEO.esperados.length) f.push('Recorrido automático: una tecla no lo detiene');
  return f;
}

export function lineasVideoconferencia(r) {
  if (!r) return ['- Herramientas: sin resultados'];
  const m = r.medicion ?? {};
  const n = (x) => (x == null ? 'sin dato' : x.toLocaleString('es-CO'));
  return [
    `- Medición (\`#medicion=${MEDICION.segundos}&paradas=${MEDICION.paradas}\`): ${m.estado}; estados ${m.visitados?.join(', ')}; filas ${m.filas} con cifras válidas ${m.numeros ? 'sí' : 'no'}; remedidas en media y liviana ${m.remedidas}; vuelos medidos ${m.vuelos?.join(', ') || 'ninguno'}; calidad al terminar ${m.calidad}; panel dentro de la ventana ${m.panel?.dentro ? 'sí' : 'no'} con ${m.panel?.filas} filas; descarga \`${m.archivo}\` igual al informe ${m.descargaIgual ? 'sí' : 'no'}`,
    `  - Cifras con SwiftShader (no representan el equipo de la prueba): reposo mínimo ${n(m.resumen?.reposo?.minimo)} cuadros/s; costo máximo ${n(m.resumen?.costo?.maximo)} ms; criterio de 45 cumplido ${m.resumen?.criterio ? 'sí' : 'no'}`,
    `- Medición detenida con Esc: ${r.medicionDetenida?.estado}; filas ${r.medicionDetenida?.filas}; calidad ${r.medicionDetenida?.calidad}; panel ${r.medicionDetenida?.panel ? 'sí' : 'no'}`,
    `- Recorrido automático (\`#recorrido=${VIDEO.segundos}&paradas=${VIDEO.paradas}\`): ${r.video?.estado}; estados ${r.video?.visitados?.join(', ')}; termina en ${r.video?.parada}`,
    `- Recorrido automático detenido con una tecla: ${r.videoDetenido?.estado}; estados visitados ${r.videoDetenido?.visitados?.length ?? 0}`,
  ];
}
