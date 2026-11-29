// Actores ligados a los efectos presentes de la teoría de cambio (etapa 10.b.b): los de contenido/actores.json cuyo
// campo «efectos» incluye un efecto que el motor deriva de las condiciones activas. Sin Three.js: lo usan los
// marcadores (capa «actores_efecto») y la leyenda de la red, que solo nombra las categorías con marcador (etapa 11.a).
import contenido from '../../contenido/actores.json';
import { motor } from '../reglas/reglas.js';

export const CAPA_ACTORES_EFECTO = contenido.red.efectos.actores_efecto.capa;

/** Actores (entradas de actores.json) con algún efecto presente para esas condiciones. */
export function actoresPorEfecto(condiciones = []) {
  const presentes = new Set(motor.evaluar(condiciones).efectos);
  return contenido.actores.filter((a) => (a.efectos ?? []).some((e) => presentes.has(e)));
}

/** Categorías de esos actores (familia, comunitario, aliado…). */
export const categoriasPorEfecto = (condiciones) => new Set(actoresPorEfecto(condiciones).map((a) => a.categoria));
