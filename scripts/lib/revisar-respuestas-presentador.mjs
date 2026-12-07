// Banco de respuestas desde el presentador (etapa 14.a): la tecla R abre el banco en el lugar del panel de la parada
// actual, con todas las preguntas de contenido/respuestas.json y fuente en cada una; una pregunta se abre; «Ir a» lleva
// la vista principal a la parada de apoyo sin clics en ella; R cierra el banco, vuelve el panel de la parada actual y no
// llega a la vista principal. La llama revisar-presentador.mjs con sus utilidades de espera. Captura
// presentador-respuestas.png con una respuesta abierta.
import path from 'node:path';
import { readFile } from 'node:fs/promises';

const ARCHIVO = new URL('../../contenido/respuestas.json', import.meta.url);

const leer = () => {
  const banco = document.querySelector('.panel.respuestas');
  const actual = document.querySelector('.panel.actual');
  const items = [...document.querySelectorAll('.respuesta')];
  return {
    abierto: Boolean(banco && !banco.hidden),
    actualVisible: Boolean(actual && !actual.hidden),
    pulsado: document.querySelector('.boton-respuestas')?.getAttribute('aria-pressed') ?? '',
    ids: items.map((li) => li.dataset.id),
    conFuente: items.filter((li) => li.querySelectorAll('.actual-fuentes li').length > 0).length,
    abiertas: items.filter((li) => li.querySelector('details')?.open).map((li) => li.dataset.id),
    estado: window.presentador.respuestas?.() ?? null,
  };
};

export async function pruebasRespuestas(principal, presentador, prueba, { esperar, ambas, dirCapturas }) {
  const captura = 'presentador-respuestas.png';
  const lista = JSON.parse(await readFile(ARCHIVO, 'utf8')).respuestas ?? [];
  const ids = lista.map((r) => r.id);
  const paradaInicial = await principal.evaluate(() => document.documentElement.dataset.parada);
  // Respuesta de prueba: la primera con parada de apoyo distinta de la parada actual.
  const elegida = lista.find((r) => r.parada && r.parada !== paradaInicial);
  await principal.evaluate(() => {
    window.__toquesBanco = 0;
    for (const tipo of ['click', 'pointerdown']) document.addEventListener(tipo, () => window.__toquesBanco++, true);
  });

  await presentador.keyboard.press('r');
  await prueba(`Tecla R: banco de respuestas abierto en el lugar del panel actual, con ${ids.length} preguntas y fuente en cada una`, async () => {
    const ok = await esperar(presentador, () => document.querySelector('.panel.respuestas')?.hidden === false);
    const e = await presentador.evaluate(leer);
    return ok && e.abierto && !e.actualVisible && e.pulsado === 'true' && e.estado === true && ids.length > 0 && e.ids.join() === ids.join() && e.conFuente === ids.length;
  });
  if (!elegida) return captura;

  await presentador.click(`.respuesta[data-id="${elegida.id}"] summary`);
  await prueba(`${elegida.id} abierta con su respuesta y el botón «Ir a ${elegida.parada}»`, async () => {
    const e = await presentador.evaluate(leer);
    const texto = await presentador.textContent(`.respuesta[data-id="${elegida.id}"] .respuesta-texto`);
    const visible = await presentador.isVisible(`.respuesta[data-id="${elegida.id}"] .respuesta-ir`);
    return e.abiertas.join() === elegida.id && texto === elegida.respuesta && visible;
  });

  await presentador.click(`.respuesta[data-id="${elegida.id}"] .respuesta-ir`);
  await prueba(`«Ir a ${elegida.parada}» lleva las dos vistas a la parada de apoyo, sin clics en la vista principal`, async () =>
    (await ambas(principal, presentador, [elegida.parada])) && (await principal.evaluate(() => window.__toquesBanco)) === 0);
  await presentador.screenshot({ path: path.join(dirCapturas, captura) });

  await presentador.keyboard.press('r');
  await prueba('Tecla R de nuevo: banco cerrado, panel de la parada actual visible y la vista principal sin cambio', async () => {
    const ok = await esperar(presentador, () => document.querySelector('.panel.respuestas')?.hidden === true);
    const e = await presentador.evaluate(leer);
    const parada = await principal.evaluate(() => document.documentElement.dataset.parada);
    return ok && !e.abierto && e.actualVisible && e.pulsado === 'false' && e.estado === false && parada === elegida.parada;
  });
  return captura;
}
