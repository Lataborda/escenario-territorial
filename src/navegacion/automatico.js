// Recorrido automático (etapa 13): avanza solo por los estados del recorrido, con sus vuelos, para medir el rendimiento
// (#medicion=, src/ui/medicion.js) o grabar el video de respaldo (#recorrido=). Avanza como el teclado (siguiente) o con
// irA cuando la lista salta de parada; espera el fin del vuelo antes de cada estado. Esc lo detiene; en el video, también
// otra tecla (salvo F y los atajos con modificadoras) o un clic, y quien presenta sigue a mano desde ahí.
import { obtener } from '../estado.js';
import { PARADAS, cantidadPasos, irA, siguiente } from './recorrido.js';

const LIMITE_VUELO_MS = 15000;

/** Estados { parada, paso } de las paradas pedidas (todas con lista null), en el orden del recorrido. */
export function estadosDelRecorrido(lista = null) {
  const pedidas = lista && new Set(lista);
  return PARADAS.filter((p) => !pedidas || pedidas.has(p.id)).flatMap((p) =>
    Array.from({ length: cantidadPasos(p) }, (_, paso) => ({ parada: p.id, paso })),
  );
}

const TODOS = estadosDelRecorrido();
const clave = (e) => `${e.parada}.${e.paso}`;
const cuadro = () => new Promise((r) => requestAnimationFrame(r));
export const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

/** Espera el fin del vuelo en curso (atributo de src/navegacion/camara.js), con un límite. */
export async function esperarVuelo() {
  await cuadro();
  await cuadro();
  const inicio = performance.now();
  while (document.documentElement.dataset.transicion && performance.now() - inicio < LIMITE_VUELO_MS) await cuadro();
}

// Lleva la vista al estado pedido: sin cambio si ya está en él; siguiente() si es el que sigue; irA en otro caso.
// Devuelve true si hubo vuelo (la cámara de src/navegacion/camara.js marca el vuelo al empezarlo).
async function ir(estado) {
  const e = obtener();
  const actual = TODOS.findIndex((x) => x.parada === e.parada && x.paso === e.paso);
  if (actual >= 0 && clave(TODOS[actual]) === clave(estado)) return false;
  if (actual >= 0 && TODOS[actual + 1] && clave(TODOS[actual + 1]) === clave(estado)) siguiente();
  else irA(estado.parada, { paso: estado.paso });
  const vuela = Boolean(document.documentElement.dataset.transicion);
  await esperarVuelo();
  return vuela;
}

// En el video, la tecla F (pantalla completa), las teclas modificadoras y sus combinaciones (atajos del sistema para
// grabar la pantalla) no detienen el recorrido.
const SIN_EFECTO = new Set(['f', 'F', 'Shift', 'Meta', 'Control', 'Alt', 'CapsLock']);
const detieneVideo = (e) => !(e.metaKey || e.ctrlKey || e.altKey || SIN_EFECTO.has(e.key));

/**
 * Recorre los estados en orden. enEstado(estado, i, irAl, activo) recibe la función que lleva la vista al estado y espera
 * su vuelo (la medición la envuelve para contar los cuadros del vuelo) y activo(), falso desde que se pide detenerlo.
 * alTerminar(motivo): 'terminado', 'detenido' o 'error'.
 * conEntrada: cualquier tecla o clic detiene el recorrido (video); sin ella, solo Esc.
 */
export function crearRecorridoAutomatico(estados, { enEstado, alTerminar = () => {}, conEntrada = false }) {
  const d = { estado: 'en curso', indice: -1, total: estados.length, visitados: [] };
  const detener = (evento) => {
    if (d.estado !== 'en curso') return;
    if (evento.type === 'keydown' && evento.key !== 'Escape' && (!conEntrada || !detieneVideo(evento))) return;
    d.estado = 'detenido';
  };
  window.addEventListener('keydown', detener, true);
  if (conEntrada) window.addEventListener('pointerdown', detener, true);

  (async () => {
    for (let i = 0; i < estados.length && d.estado === 'en curso'; i++) {
      d.indice = i;
      await enEstado(estados[i], i, () => ir(estados[i]), () => d.estado === 'en curso');
      d.visitados.push(clave(estados[i]));
    }
    if (d.estado === 'en curso') d.estado = 'terminado';
    window.removeEventListener('keydown', detener, true);
    window.removeEventListener('pointerdown', detener, true);
    alTerminar(d.estado);
  })().catch((error) => {
    d.estado = 'error';
    console.error('Recorrido automático:', error);
    alTerminar(d.estado);
  });

  return { datos: () => ({ ...d, visitados: [...d.visitados] }) };
}

/** Recorrido para el video (#recorrido=S): S segundos en cada estado tras su vuelo. */
export function crearRecorridoVideo({ segundos, paradas }) {
  return crearRecorridoAutomatico(estadosDelRecorrido(paradas), {
    conEntrada: true,
    enEstado: async (estado, i, irAl, activo) => {
      await irAl();
      const hasta = performance.now() + segundos * 1000;
      while (activo() && performance.now() < hasta) await esperar(100);
    },
  });
}
