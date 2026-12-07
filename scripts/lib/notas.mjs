// respaldo/notas.md: notas del presentador por momento y parada, con inicio previsto, pasos,
// diapositiva del respaldo, ficha en pantalla, paneles de la etapa 12 y fuentes. Sirve cuando la vista del presentador no está.
import { abreviar } from '../../src/util/fuentes.js';

const minutos = (x) => `${String(x).replace('.', ',')} min`;
const reloj = (min) => {
  const s = Math.round(min * 60);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

// Paneles de la etapa 12 que acompañan a la ficha: pregunta en pantalla, ficha de sesión y tarea auténtica.
function paneles(p, contenido) {
  const capas = [p.estado, ...(p.pasos ?? []).map((x) => x.estado)].flatMap((e) => e?.capas ?? []);
  const s = contenido.ficha_sesion;
  const t = contenido.tarea;
  const l = [];
  if (capas.includes('pregunta_detonante')) l.push(`**Pregunta en pantalla.** ${s.pregunta_orientadora}`);
  if (p.actividad) l.push(`**Pregunta en pantalla.** ${p.actividad.pregunta}`, `**Secuencia sugerida.** ${p.actividad.secuencia.join(', ')}`);
  if (capas.includes('ficha_sesion')) l.push(`**${s.titulo}.** ${s.campos.map((c) => `${c.rotulo}: ${s[c.clave]}`).join(' ')}`);
  if (capas.includes('tarea') && t) l.push(`**${t.titulo}.** ${t.consigna.map((x, i) => `${i + 1}. ${x}`).join(' ')} ${t.producto}`);
  return l.flatMap((x) => [x, '']);
}

const fuentesDe = (referencias, fuentes) =>
  abreviar(referencias, fuentes).map((x) => (x.pendiente ? `${x.texto} (por verificar)` : x.texto)).join(' · ');

// Banco de respuestas para el jurado (etapa 14.a, contenido/respuestas.json), al final de las notas.
export const TITULO_BANCO = 'Banco de respuestas para el jurado';
function banco(respuestas, fuentes) {
  const lista = respuestas?.respuestas ?? [];
  if (!lista.length) return [];
  const l = [`## ${TITULO_BANCO}`, '', 'Respuestas breves a las preguntas previsibles del jurado, con su fuente (`contenido/respuestas.json`). En la vista del presentador, tecla R.', ''];
  for (const r of lista) {
    const datos = [r.parada ? `Parada de apoyo ${r.parada}` : null, r.estado_texto !== 'revisado' ? `texto en ${r.estado_texto}` : null].filter(Boolean);
    l.push(`### ${r.id} · ${r.pregunta}`, '');
    if (datos.length) l.push(`- ${datos.join(' · ')}`, '');
    l.push(`**Respuesta.** ${r.respuesta}`, '');
    if (r.nota) l.push(`**Apoyo.** ${r.nota}`, '');
    if (r.verificar?.length) l.push(`**Por verificar.** ${r.verificar.join(' ')}`, '');
    l.push(`**Fuentes.** ${fuentesDe(r.fuentes, fuentes)}`, '');
  }
  return l;
}

/** contenido: paradas.json; fuentes: objeto de fuentes.json; diapositivas: lista del respaldo; respuestas: respuestas.json. */
export function notasPresentador({ contenido, fuentes, diapositivas, huella, fecha, respuestas = null }) {
  const { paradas, momentos } = contenido;
  const numero = (id, paso = 0) => diapositivas.findIndex((d) => d.parada === id && d.paso === paso) + 1;
  const ultima = (id) => diapositivas.findLastIndex((d) => d.parada === id) + 1;
  const saltables = paradas.filter((p) => p.saltable).map((p) => p.id);
  const l = [
    '# Notas del presentador',
    '',
    'Archivo generado por `npm run respaldo` a partir de `contenido/paradas.json`; no se edita a mano. Acompaña a `respaldo/index.html` cuando la vista del presentador no está disponible.',
    '',
    `- Guion: ${minutos(contenido.duracion_total)}; ensayo objetivo: ${minutos(contenido.ensayo_objetivo)}; tolerancia: ${minutos(contenido.tolerancia_minutos)}.`,
    `- Paradas saltables (decisión D6): ${saltables.join(', ') || 'ninguna'}.`,
    `- Respaldo: ${diapositivas.length} imágenes (una por parada y por paso, y en la actividad una por preajuste y otra con el diagrama, \`#p=P19&v=S2\`). Teclas: flechas, espacio, Av Pág y Re Pág; 0 a 6 para los momentos; Inicio y Fin; F para pantalla completa. El hash \`#p=P14&paso=1\` abre una diapositiva.`,
    `- Generado: ${fecha}; huella del contenido: \`${huella}\`.`,
    '',
  ];
  let inicio = 0;
  let inicioMomento = 0;
  for (const m of momentos) {
    l.push(`## ${m.id} · ${m.nombre} (${minutos(m.meta)}, ${reloj(inicioMomento)} a ${reloj(inicioMomento + m.meta)})`, '');
    inicioMomento += m.meta;
    for (const p of paradas.filter((x) => x.momento === m.id)) {
      const n = Math.max(1, p.pasos?.length ?? 0);
      const datos = [
        `inicio previsto ${reloj(inicio)}`,
        minutos(p.minutos),
        `escala ${p.escala}`,
        ultima(p.id) > numero(p.id) ? `diapositivas ${numero(p.id)} a ${ultima(p.id)}` : `diapositiva ${numero(p.id)}`,
      ];
      if (p.saltable) datos.push('**saltable**');
      if (p.estado_texto !== 'revisado') datos.push(`texto en ${p.estado_texto}`);
      l.push(`### ${p.id} · ${p.titulo}`, '', `- ${datos.join(' · ')}`);
      if (n > 1) l.push(`- Pasos: ${p.pasos.map((x) => x.rotulo).join(' · ')}`);
      l.push('', `**Notas.** ${p.notas}`, '', `**Ficha en pantalla.** ${p.ficha}`, '', ...paneles(p, contenido));
      l.push(`**Fuentes.** ${fuentesDe(p.fuentes, fuentes)}`, '');
      inicio += p.minutos;
    }
  }
  l.push(...banco(respuestas, fuentes));
  return l.join('\n');
}
