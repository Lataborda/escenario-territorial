// Muestras de rendimiento (etapa 13) para el recorrido de medición (src/ui/medicion.js): cuadros dibujados por la escena
// en un intervalo (cuadros por segundo, media, percentil 95 y peor intervalo entre cuadros), costo del cuadro con la
// tarjeta gráfica sincronizada (escena.costo(), clave «medicion» en 'costo') y memoria de JavaScript (solo Chrome).
// Mientras mide, la clave «medicion» del estado quita el tope del dibujo (src/escena/ritmo.js).
import { cambiar } from '../estado.js';

const LIMITE_MS = 20000; // tope de cada muestra en un equipo muy lento
const cuadro = () => new Promise((r) => requestAnimationFrame(r));
const redondear = (x, d = 1) => (Number.isFinite(x) ? Number(x.toFixed(d)) : null);

function percentil(valores, p) {
  if (!valores.length) return null;
  const orden = [...valores].sort((a, b) => a - b);
  return orden[Math.min(orden.length - 1, Math.floor(p * orden.length))];
}

// Contador de cuadros dibujados: un intervalo por cuadro nuevo de la escena, medido entre cuadros del navegador.
function contar(escena) {
  const inicio = performance.now();
  const n0 = escena.cuadros();
  const intervalos = [];
  let previo = null;
  let n = n0;
  let activo = true;
  const paso = (t) => {
    if (!activo) return;
    const m = escena.cuadros();
    if (m > n) {
      if (previo != null) intervalos.push(t - previo);
      previo = t;
      n = m;
    }
    requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
  return {
    dibujados: () => n - n0,
    transcurrido: () => performance.now() - inicio,
    cerrar() {
      activo = false;
      const ms = performance.now() - inicio;
      const media = intervalos.length ? intervalos.reduce((a, b) => a + b, 0) / intervalos.length : null;
      return {
        cuadros: n - n0,
        segundos: redondear(ms / 1000, 2),
        cps: redondear(((n - n0) * 1000) / ms),
        media: redondear(media),
        p95: redondear(percentil(intervalos, 0.95)),
        peor: redondear(intervalos.length ? Math.max(...intervalos) : null),
      };
    },
  };
}

/** Muestra de ms milisegundos con al menos «minimo» cuadros dibujados. */
export async function muestrear(escena, { ms, minimo = 3 }) {
  const c = contar(escena);
  while ((c.transcurrido() < ms || c.dibujados() < minimo) && c.transcurrido() < ms + LIMITE_MS) await cuadro();
  return c.cerrar();
}

/** Cuadros dibujados mientras corre la promesa de fn() (un vuelo); valor: lo que devuelve fn(). */
export async function medirMientras(escena, fn) {
  const c = contar(escena);
  const valor = await fn();
  return { ...c.cerrar(), valor };
}

/** Costo del cuadro sincronizado: media y peor de «cuadros» cuadros (al menos 3 dentro de ms). */
export async function medirCosto(escena, { cuadros = 12, ms = 1500 }) {
  cambiar({ medicion: 'costo' });
  const valores = [];
  let n = escena.cuadros();
  const inicio = performance.now();
  try {
    while (valores.length < cuadros && (performance.now() - inicio < ms || valores.length < 3) && performance.now() - inicio < ms + LIMITE_MS) {
      await cuadro();
      const m = escena.cuadros();
      const costo = escena.costo();
      if (m > n && costo != null) valores.push(costo);
      n = m;
    }
  } finally {
    cambiar({ medicion: 'cuadros' });
  }
  return {
    media: redondear(valores.length ? valores.reduce((a, b) => a + b, 0) / valores.length : null),
    peor: redondear(valores.length ? Math.max(...valores) : null),
    cuadros: valores.length,
  };
}

/** Memoria de JavaScript en uso, en MB (null fuera de Chrome). */
export const memoria = () => (performance.memory ? redondear(performance.memory.usedJSHeapSize / 2 ** 20) : null);
