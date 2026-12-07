// Revisión del respaldo en imágenes: abre respaldo/index.html por file:// sin red, carga cada imagen
// y prueba el teclado. Compara la huella del contenido con la actual.
import { createHash } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { bloquearExternas, vigilar } from './revisar-pagina.mjs';
import { TITULO_BANCO } from './notas.mjs';

export const CARPETA_RESPALDO = 'respaldo';
const ESPERA_MS = 30000;
const CAPA_PANEL = 'teoria_cambio'; // capa del panel de condiciones (src/reglas/reglas.js)

// Huella de paradas.json, fuentes.json y condiciones.json: indica si el respaldo corresponde al contenido actual.
export async function huellaContenido(raiz) {
  const h = createHash('sha256');
  for (const nombre of ['paradas', 'fuentes', 'condiciones', 'respuestas']) h.update(await readFile(path.join(raiz, 'contenido', `${nombre}.json`)));
  return h.digest('hex').slice(0, 12);
}

// Estados esperados del recorrido: uno por parada y uno por paso. Con condiciones (contenido/condiciones.json), en la
// parada que trae el panel de condiciones, además, una variante por preajuste con condiciones y una con el diagrama
// del último (etapa 10.b.b).
export const estadosDe = (paradas, condiciones = null) =>
  paradas.flatMap((p) => {
    const pasos = Array.from({ length: Math.max(1, p.pasos?.length ?? 0) }, (_, k) => ({ parada: p.id, paso: k }));
    if (!condiciones || !(p.estado?.capas ?? []).includes(CAPA_PANEL)) return pasos;
    const preajustes = condiciones.preajustes.filter((x) => x.condiciones.length);
    const ultimo = preajustes.at(-1);
    return [
      ...pasos,
      ...preajustes.map((x) => ({ parada: p.id, paso: 0, variante: x.id, condiciones: x.condiciones })),
      ...(ultimo ? [{ parada: p.id, paso: 0, variante: 'diagrama', condiciones: ultimo.condiciones, diagrama: true }] : []),
    ];
  });

// Banco de respuestas (etapa 14.a) al final de respaldo/notas.md: la sección y cada pregunta de contenido/respuestas.json.
async function revisarBancoEnNotas(raiz) {
  try {
    const notas = await readFile(path.join(raiz, CARPETA_RESPALDO, 'notas.md'), 'utf8');
    const lista = JSON.parse(await readFile(path.join(raiz, 'contenido', 'respuestas.json'), 'utf8')).respuestas ?? [];
    const seccion = notas.includes(`## ${TITULO_BANCO}`);
    const presentes = lista.filter((r) => notas.includes(`### ${r.id} · ${r.pregunta}`)).length;
    return { seccion, presentes, esperadas: lista.length };
  } catch (error) {
    return { seccion: false, presentes: 0, esperadas: null, error: error.message.split('\n')[0] };
  }
}

export async function revisarRespaldo(navegador, raiz, { paradas, condiciones = null, ventana = { width: 1600, height: 900 } }) {
  const archivo = path.join(raiz, CARPETA_RESPALDO, 'index.html');
  const r = { url: pathToFileURL(archivo).href, existe: true, cargo: false, ms: null, errores: [], avisos: [], solicitudes: 0, externas: [] };
  try {
    await stat(archivo);
  } catch {
    return { ...r, existe: false };
  }
  const contexto = await navegador.newContext({ viewport: ventana, deviceScaleFactor: 1 });
  await bloquearExternas(contexto, null);
  const pagina = await contexto.newPage();
  vigilar(pagina, null, r);
  try {
    const inicio = Date.now();
    await pagina.goto(r.url, { waitUntil: 'load', timeout: ESPERA_MS });
    await pagina.waitForFunction(() => document.documentElement.dataset.listo === '1', null, { timeout: ESPERA_MS });
    r.cargo = true;
    r.ms = Date.now() - inicio;
    const info = await pagina.evaluate(() => window.respaldo.info());
    r.total = info.total;
    r.huella = info.huella;
    // Cada imagen carga y mide lo mismo.
    const medidas = await pagina.evaluate(() =>
      Promise.all(
        window.respaldo.fuentes().map(
          (src) =>
            new Promise((resolver) => {
              const img = new Image();
              img.onload = () => resolver(`${img.naturalWidth}×${img.naturalHeight}`);
              img.onerror = () => resolver(null);
              img.src = src;
            }),
        ),
      ),
    );
    r.cargadas = medidas.filter(Boolean).length;
    r.medidas = [...new Set(medidas.filter(Boolean))];
    const esperados = estadosDe(paradas, condiciones);
    r.esperados = esperados.length;
    // Teclado: avance, retroceso, fin, momento 3 e hash directo.
    const leer = () => pagina.evaluate(() => window.respaldo.info());
    const pasos = [];
    await pagina.keyboard.press('ArrowRight');
    pasos.push((await leer()).actual === 1);
    await pagina.keyboard.press('ArrowLeft');
    pasos.push((await leer()).actual === 0);
    await pagina.keyboard.press('End');
    pasos.push((await leer()).actual === info.total - 1);
    await pagina.keyboard.press('3');
    const m3 = paradas.find((p) => p.momento === 'M3')?.id;
    pasos.push((await leer()).parada === m3);
    await pagina.evaluate(() => (location.hash = 'p=P14&paso=2'));
    await pagina.waitForFunction(() => window.respaldo.info().paso === 2, null, { timeout: 5000 });
    pasos.push((await leer()).parada === 'P14');
    r.navegacion = pasos.every(Boolean);
  } catch (error) {
    r.errores.push(`Respaldo: ${error.message.split('\n')[0]}`);
  } finally {
    await contexto.close();
  }
  r.huellaActual = await huellaContenido(raiz);
  r.actualizado = r.huella === r.huellaActual;
  r.banco = await revisarBancoEnNotas(raiz);
  return r;
}
