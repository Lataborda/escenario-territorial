// Actividad desde el presentador (etapa 12): con la vista principal en P19, el presentador activa la siguiente
// condición de la secuencia, una condición suelta, un preajuste, la demostración sin C8 (ajuste A12) y el diagrama,
// sin ningún clic en la vista principal (criterio de la etapa 12). También la tecla T del presentador en otra parada.
// La llama revisar-presentador.mjs con sus utilidades de espera. Captura presentador-actividad.png tras la demostración.
import path from 'node:path';

const PARADA = 'P19';
const OTRA = 'P20';
const CAPAS_RED = ['red_mercados', 'poligono_red']; // en la escena: enlaces_comercio y poligono_red (leer)

const leer = () => {
  const e = window.escenario.estado();
  const capas = window.escenario.actores()?.capas ?? {};
  return { parada: e.parada, escenario: e.escenario, condiciones: e.condiciones, capas: e.capas, diagrama: e.diagrama, red: ['enlaces_comercio', 'poligono_red'].map((c) => Boolean(capas[c]?.visible)) };
};

export async function pruebasActividad(principal, presentador, prueba, { esperar, ambas, secuencia, dirCapturas }) {
  const captura = 'presentador-actividad.png';
  // Cuenta los clics y toques en la vista principal desde aquí.
  await principal.evaluate(() => {
    window.__toques = 0;
    for (const tipo of ['click', 'pointerdown']) document.addEventListener(tipo, () => window.__toques++, true);
  });
  const enPrincipal = (fn, arg) => esperar(principal, fn, arg);
  await presentador.click(`.indice-parada button[data-parada="${PARADA}"]`);
  await prueba(`${PARADA} en las dos vistas, con la sección de la actividad y la pregunta en el presentador`, async () =>
    (await ambas(principal, presentador, [PARADA])) &&
    (await esperar(presentador, () => !document.querySelector('.actividad')?.hidden && document.querySelector('.actual-pregunta')?.dataset.tipo === 'actividad')));

  await presentador.click('#act-siguiente');
  await prueba(`«Activar la siguiente» del presentador activa ${secuencia[0]} en la principal`, () =>
    enPrincipal((id) => window.escenario.estado().condiciones.join() === id, secuencia[0]));
  await presentador.click(`.act-condicion[data-condicion="${secuencia[1]}"]`);
  await prueba(`interruptor ${secuencia[1]} del presentador`, async () =>
    (await enPrincipal((ids) => ids.every((c) => window.escenario.estado().condiciones.includes(c)), secuencia.slice(0, 2))) &&
    (await esperar(presentador, (id) => document.querySelector(`.act-condicion[data-condicion="${id}"]`)?.getAttribute('aria-pressed') === 'true', secuencia[1])));

  await presentador.click('.act-preajuste[data-preajuste="S3"]');
  await prueba('preajuste S3 desde el presentador', () => enPrincipal(() => window.escenario.estado().escenario === 'S3'));
  await presentador.click('.act-condicion[data-condicion="C8"]');
  await prueba('demostración desde el presentador: sin C8 la principal vuelve a S2 con la red visible', async () => {
    if (!(await enPrincipal(() => window.escenario.estado().escenario === 'S2' && !window.escenario.estado().condiciones.includes('C8')))) return false;
    const e = await principal.evaluate(leer);
    return CAPAS_RED.every((c, i) => e.capas.includes(c) && e.red[i]);
  });
  await presentador.screenshot({ path: path.join(dirCapturas, captura) });
  await presentador.click('#act-diagrama');
  await prueba('botón Diagrama del presentador abre el diagrama de la principal', () => enPrincipal(() => window.escenario.estado().diagrama === true));
  await presentador.click('#act-diagrama');
  await prueba('y lo cierra', () => enPrincipal(() => window.escenario.estado().diagrama === false));
  await prueba('ningún clic en la vista principal durante la actividad', async () => (await principal.evaluate(() => window.__toques)) === 0);

  await presentador.click(`.indice-parada button[data-parada="${OTRA}"]`);
  await ambas(principal, presentador, [OTRA]);
  await presentador.keyboard.press('t');
  await prueba(`tecla T del presentador abre el panel de condiciones en ${OTRA}`, async () =>
    (await enPrincipal(() => window.escenario.estado().capas.includes('teoria_cambio'))) &&
    (await esperar(presentador, () => !document.querySelector('.actividad')?.hidden)));
  await presentador.keyboard.press('t');
  await prueba('otra vez T lo cierra', async () =>
    (await enPrincipal(() => !window.escenario.estado().capas.includes('teoria_cambio'))) &&
    (await esperar(presentador, () => document.querySelector('.actividad')?.hidden === true)));
  return captura;
}
