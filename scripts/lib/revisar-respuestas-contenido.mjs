// Banco de respuestas para el jurado (contenido/respuestas.json, etapa 14.a): ids únicos, pregunta entre signos,
// respuesta con texto y 60 palabras como máximo, al menos una fuente, parada de apoyo existente y estado del texto.
// Las referencias a fuentes, los términos vetados y los valores de estado_texto los revisa revisar-textos.mjs.
import { contarPalabras } from './contenido.mjs';
import { LIMITE_PALABRAS } from './revisar-textos.mjs';

const ARCHIVO = 'respuestas.json';
const pregunta = (texto) => typeof texto === 'string' && texto.startsWith('¿') && texto.endsWith('?');

export function revisarRespuestas(datos) {
  const errores = [];
  const lista = datos.respuestas?.respuestas;
  if (!Array.isArray(lista) || !lista.length) return { errores: [`${ARCHIVO}: sin respuestas`], resumen: null };
  const paradas = new Set((datos.paradas?.paradas ?? []).map((p) => p.id));
  const ids = new Set();
  let palabrasMax = 0;
  for (const [i, r] of lista.entries()) {
    const donde = `${ARCHIVO} · ${r.id ?? `respuesta ${i + 1}`}`;
    if (typeof r.id !== 'string' || !/^R\d+$/.test(r.id)) errores.push(`${donde}: id con la forma R1, R2…`);
    else if (ids.has(r.id)) errores.push(`${donde}: id repetido`);
    ids.add(r.id);
    if (!pregunta(r.pregunta)) errores.push(`${donde}: la pregunta no va entre signos de interrogación`);
    if (typeof r.respuesta !== 'string' || !r.respuesta.trim()) errores.push(`${donde}: sin respuesta`);
    else {
      const n = contarPalabras(r.respuesta);
      palabrasMax = Math.max(palabrasMax, n);
      if (n > LIMITE_PALABRAS) errores.push(`${donde}: respuesta de ${n} palabras (máximo ${LIMITE_PALABRAS})`);
    }
    if (!Array.isArray(r.fuentes) || !r.fuentes.length) errores.push(`${donde}: sin fuentes`);
    if (r.parada !== undefined && !paradas.has(r.parada)) errores.push(`${donde}: parada desconocida «${r.parada}»`);
    if (!r.estado_texto) errores.push(`${donde}: falta «estado_texto»`);
  }
  const borrador = lista.filter((r) => r.estado_texto !== 'revisado').length;
  return { errores, resumen: { respuestas: lista.length, borrador, palabrasMax } };
}
