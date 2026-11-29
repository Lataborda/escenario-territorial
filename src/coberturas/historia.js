// Capa histórica (etapa 11.a, P16): conjuntos de coberturas por año, con las del plano de cada año
// (contenido/escenarios.json, capa_historica.anios[].coberturas) sobre las del escenario base, y la cobertura vigente:
// la del año con la capa encendida y un año con coberturas; si no, la del escenario. Sin Three.js: lo usan las
// coberturas, la leyenda y la validación.
import contenido from '../../contenido/escenarios.json';

const H = contenido.capa_historica;
export const CAPA_HISTORICA = H.capa;
const base = contenido.escenarios.find((e) => e.id === H.base) ?? contenido.escenarios[0];

/** Conjuntos con la forma de un escenario: { id (el año), coberturas }. */
export const ESCENARIOS_HISTORICOS = H.anios
  .filter((a) => a.coberturas)
  .map((a) => ({ id: a.id, coberturas: { ...base.coberturas, ...a.coberturas } }));

const ANIOS = new Set(ESCENARIOS_HISTORICOS.map((h) => h.id));

/** Id del conjunto de coberturas que se ve: un año de la capa histórica o el escenario. */
export const coberturaVigente = ({ capas, anio, escenario }) => (capas.includes(CAPA_HISTORICA) && ANIOS.has(anio) ? anio : escenario);

/** Conjunto (escenario o año) por id. */
export const conjuntoDe = (id) => contenido.escenarios.find((s) => s.id === id) ?? ESCENARIOS_HISTORICOS.find((h) => h.id === id) ?? null;
