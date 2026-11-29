// Revisión de M3 (etapa 11.a), desde revisarFlujos (revisar-sintesis.mjs) en la página con #captura=1: lentes de
// P14 (capa y ficha de cada lente, contraste del cierre, rótulos, cambio de lente), capa histórica de P16 (cobertura
// del plano distinta por año, leyenda y ficha del año) y vista S1 de P17 (flujos de conocimiento que salen de la
// maqueta). Capturas lentes-*.jpg, historia-*.jpg y s1-conocimiento.jpg.
import path from 'node:path';
import { irPorHash } from './revisar-paradas.mjs';

const MAXIMO_ROTULOS = 7;
const CAMBIO_MAXIMO_MS = 1000;

// Rótulos, ficha de la izquierda, cruces con la interfaz y presupuesto del cuadro.
function leer() {
  for (let k = 0; k < 2; k++) window.escenario.dibujarCuadro();
  const vis = (sel) => [...document.querySelectorAll(sel)].filter((x) => !x.hidden && x.offsetParent !== null);
  const caja = (x) => x.getBoundingClientRect();
  const cruzan = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  const rotulos = vis('.rotulos-flujos > *, .rotulos-finca > *').map(caja);
  const interfaz = vis('.ficha, .lente, .momentos, .botonera, .columna-derecha > *').map(caja);
  const ficha = vis('.ficha').map(caja)[0];
  const izquierda = vis('.lente')[0];
  const e = window.escenario.estado();
  return {
    lente: e.lente,
    anio: e.anio,
    escenario: e.escenario,
    capas: e.capas,
    actores: Object.fromEntries(Object.entries(window.escenario.actores().capas).filter(([, v]) => v.visible).map(([k, v]) => [k, v])),
    flujos: Object.fromEntries(Object.entries(window.escenario.flujos().capas).filter(([, v]) => v.visible).map(([k, v]) => [k, v])),
    tarjeta: izquierda ? { titulo: izquierda.querySelector('.lente-titulo')?.textContent ?? '', texto: izquierda.textContent, cortada: izquierda.scrollHeight - izquierda.clientHeight } : null,
    contraste: vis('.lente-contraste').length > 0,
    leyenda: vis('.leyenda-entrada').map((x) => x.dataset.tipo),
    huella: window.escenario.coberturas().huella(),
    rotulos: rotulos.length,
    encimados: rotulos.filter((a, i) => rotulos.some((b, j) => j > i && cruzan(a, b))).length,
    sobreInterfaz: rotulos.filter((a) => interfaz.some((b) => cruzan(a, b))).length,
    columnaSobreFicha: ficha ? vis('.columna-derecha > *').map(caja).filter((c) => cruzan(c, ficha)).length : 0,
    triangulos: window.escenario.estadisticas().triangulos,
    llamadas: window.escenario.estadisticas().llamadas,
  };
}

async function capturar(pagina, dirCapturas, archivo, r) {
  await pagina.screenshot({ path: path.join(dirCapturas, archivo), type: 'jpeg', quality: 82 });
  r.capturas.push(archivo);
}

export async function revisarLentes(pagina, { dirCapturas, datos }) {
  const r = { capturas: [], lentes: [], anios: [] };
  const paradas = datos.paradas.paradas;
  const escenarios = datos.escenarios;
  const lentes = new Map(escenarios.lentes.map((l) => [l.id, l]));

  // P14: cada paso con su lente, su capa y su ficha.
  const p14 = paradas.find((p) => p.pasos?.some((s) => s.estado?.lente));
  for (let k = 0; k < p14.pasos.length; k++) {
    await irPorHash(pagina, p14.id, k);
    const m = await pagina.evaluate(leer);
    const l = lentes.get(m.lente);
    const conContraste = m.capas.includes(escenarios.contraste_lentes.capa);
    const id = conContraste ? 'contraste' : m.lente;
    await capturar(pagina, dirCapturas, `lentes-${id}.jpg`, r);
    r.lentes.push({
      id,
      lente: m.lente,
      capa: Boolean(l?.escena && m.actores[l.escena.capa]),
      tarjeta: Boolean(l && m.tarjeta?.titulo.includes(l.nombre)),
      contraste: conContraste ? m.contraste && m.tarjeta?.texto.includes(escenarios.contraste_lentes.cita) : !m.contraste,
      cortada: m.tarjeta?.cortada ?? null,
      ...(({ rotulos, encimados, sobreInterfaz, columnaSobreFicha, triangulos, llamadas }) => ({ rotulos, encimados, sobreInterfaz, columnaSobreFicha, triangulos, llamadas }))(m),
    });
  }
  // Cambio de lente: de la tecla al estado y la ficha nuevos, sin vuelo de cámara (el fundido dura 0,8 s).
  await irPorHash(pagina, p14.id, 0);
  r.cambio = await pagina.evaluate(async () => {
    const antes = window.escenario.estado().lente;
    const t0 = performance.now();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    while (window.escenario.estado().lente === antes && performance.now() - t0 < 3000) await new Promise((s) => setTimeout(s, 5));
    const tarjeta = document.querySelector('.lente');
    return { ms: Math.round(performance.now() - t0), lente: window.escenario.estado().lente, ficha: tarjeta?.dataset.lente ?? null };
  });
  r.sinVuelo = p14.pasos.every((s) => !s.camara);

  // P16: cada año cambia la cobertura del plano; ficha del año y leyenda.
  const p16 = paradas.find((p) => p.pasos?.some((s) => s.estado?.anio));
  const conCoberturas = new Set(escenarios.capa_historica.anios.filter((a) => a.coberturas).map((a) => a.id));
  for (let k = 0; k < p16.pasos.length; k++) {
    await irPorHash(pagina, p16.id, k);
    const m = await pagina.evaluate(leer);
    if (conCoberturas.has(m.anio)) await capturar(pagina, dirCapturas, `historia-${m.anio}.jpg`, r);
    r.anios.push({ anio: m.anio, propio: conCoberturas.has(m.anio), huella: m.huella, tarjeta: m.tarjeta?.titulo ?? '', cortada: m.tarjeta?.cortada ?? null, leyenda: m.leyenda, ...(({ rotulos, encimados, sobreInterfaz, columnaSobreFicha }) => ({ rotulos, encimados, sobreInterfaz, columnaSobreFicha }))(m) });
  }

  // P17: flujos de conocimiento con partículas, destinos fuera de la maqueta.
  const capa = datos.procesos.conocimiento.capa;
  const p17 = paradas.find((p) => p.estado?.capas?.includes(capa));
  await irPorHash(pagina, p17.id, 0);
  const m = await pagina.evaluate(leer);
  await capturar(pagina, dirCapturas, 's1-conocimiento.jpg', r);
  r.s1 = { parada: p17.id, escenario: m.escenario, flujo: m.flujos[capa] ?? null, ...(({ rotulos, encimados, sobreInterfaz, columnaSobreFicha, triangulos, llamadas }) => ({ rotulos, encimados, sobreInterfaz, columnaSobreFicha, triangulos, llamadas }))(m) };
  return r;
}

const problemasRotulos = (x) => x.rotulos > MAXIMO_ROTULOS || x.encimados || x.sobreInterfaz || x.columnaSobreFicha;

export function fallasLentes(r) {
  if (!r) return ['Lentes y capa histórica: sin datos'];
  const f = [];
  const falla = (texto) => f.push(`M3 (etapa 11.a): ${texto}`);
  for (const l of r.lentes) {
    if (!l.capa || !l.tarjeta) falla(`lente ${l.id}: capa ${l.capa}, ficha ${l.tarjeta}`);
    if (!l.contraste) falla(`lente ${l.id}: contraste mal mostrado`);
    if (l.cortada > 1) falla(`lente ${l.id}: ficha cortada (${l.cortada} px)`);
    if (problemasRotulos(l)) falla(`lente ${l.id}: ${l.rotulos} rótulos, ${l.encimados} encimados, ${l.sobreInterfaz} sobre la interfaz, ${l.columnaSobreFicha} paneles sobre la ficha`);
  }
  if (r.cambio.ms > CAMBIO_MAXIMO_MS || r.cambio.ficha !== r.cambio.lente || !r.sinVuelo) falla(`cambio de lente en ${r.cambio.ms} ms (ficha ${r.cambio.ficha}, sin vuelo ${r.sinVuelo})`);
  const base = r.anios.find((a) => !a.propio)?.huella;
  for (const a of r.anios) {
    if (a.propio && a.huella === base) falla(`año ${a.anio}: la cobertura no cambia respecto de hoy`);
    if (!a.tarjeta || a.cortada > 1) falla(`año ${a.anio}: ficha del año ausente o cortada`);
    if (problemasRotulos(a)) falla(`año ${a.anio}: ${a.rotulos} rótulos, ${a.encimados} encimados, ${a.sobreInterfaz} sobre la interfaz, ${a.columnaSobreFicha} paneles sobre la ficha`);
  }
  if (new Set(r.anios.map((a) => a.huella)).size !== r.anios.length) falla('dos años con la misma cobertura');
  if (!r.s1.flujo?.particulas || r.s1.escenario !== 'S1') falla(`${r.s1.parada}: flujos de conocimiento sin partículas o fuera de S1`);
  if (problemasRotulos(r.s1)) falla(`${r.s1.parada}: ${r.s1.rotulos} rótulos, ${r.s1.encimados} encimados, ${r.s1.sobreInterfaz} sobre la interfaz`);
  return f;
}

const si = (v) => (v ? 'sí' : 'no');

export function seccionLentes(r) {
  if (!r) return ['## Lentes, capa histórica y vista S1', '', '- Sin datos', ''];
  const lineas = ['## Lentes, capa histórica y vista S1 (etapa 11.a)', '', '| Paso de P14 | Capa de la lente | Ficha | Contraste | Rótulos | Triángulos | Llamadas |', '|---|---|---|---|---|---|---|'];
  for (const l of r.lentes) lineas.push(`| ${l.id} | ${si(l.capa)} | ${si(l.tarjeta)} | ${si(l.contraste)} | ${l.rotulos} (${l.encimados} encimados) | ${l.triangulos} | ${l.llamadas} |`);
  lineas.push(
    '',
    `- Cambio de lente: estado y ficha nuevos en ${r.cambio.ms} ms tras la tecla (máximo ${CAMBIO_MAXIMO_MS}); sin vuelo de cámara entre lentes: ${si(r.sinVuelo)}; las capas entran con un fundido de 0,8 s`,
    `- Capa histórica: ${r.anios.map((a) => `${a.anio} (huella ${a.huella}${a.leyenda.includes('cultivos_anuales') ? ', cultivos anuales en la leyenda' : ''})`).join('; ')}; coberturas distintas por año: ${si(new Set(r.anios.map((a) => a.huella)).size === r.anios.length)}`,
    `- Vista S1 (${r.s1.parada}): escenario ${r.s1.escenario}; ${r.s1.flujo?.destinos ?? 0} arcos hacia fuera de la maqueta, ${r.s1.flujo?.particulas ?? 0} partículas; ${r.s1.rotulos} rótulos; ${r.s1.triangulos} triángulos y ${r.s1.llamadas} llamadas en el cuadro`,
    `- Capturas: ${r.capturas.map((c) => `\`capturas/${c}\``).join(', ')}`,
    '',
  );
  return lineas;
}
