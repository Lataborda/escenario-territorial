// Ficha de sesión, tarea auténtica y actividad (etapa 12) en contenido/paradas.json: campos de la ficha de sesión con
// texto, preguntas entre signos, consigna y producto de la tarea, bloque «actividad» en una parada en modo actividad,
// secuencia sugerida con condiciones conocidas y sin repetir, y aviso previo del cronómetro menor que toda meta.
// Las referencias a fuentes las revisa revisar-textos.mjs en todo el contenido.
const CAPA_SESION = 'ficha_sesion';
const CAPA_TAREA = 'tarea';
const CAPA_PREGUNTA = 'pregunta_detonante';

const pregunta = (texto) => typeof texto === 'string' && texto.startsWith('¿') && texto.endsWith('?');

export function revisarSesion(datos) {
  const errores = [];
  const p = datos.paradas ?? {};
  const paradas = p.paradas ?? [];
  const conCapa = (id) => paradas.filter((x) => [x.estado, ...(x.pasos ?? []).map((s) => s.estado)].some((e) => e?.capas?.includes(id)));
  const condiciones = new Set((datos.condiciones?.condiciones ?? []).map((c) => c.id));

  const s = p.ficha_sesion;
  if (!s) errores.push('paradas.json · ficha_sesion: falta el bloque');
  else {
    if (!s.titulo?.trim()) errores.push('paradas.json · ficha_sesion: falta «titulo»');
    if (!s.campos?.length) errores.push('paradas.json · ficha_sesion: sin campos');
    for (const c of s.campos ?? []) {
      if (!c.rotulo?.trim()) errores.push(`paradas.json · ficha_sesion · ${c.clave}: campo sin rótulo`);
      if (typeof s[c.clave] !== 'string' || !s[c.clave].trim()) errores.push(`paradas.json · ficha_sesion: el campo «${c.clave}» no tiene texto`);
    }
    if (!s.campos?.some((c) => c.clave === 'pregunta_orientadora')) errores.push('paradas.json · ficha_sesion: sin el campo de la pregunta orientadora');
    if (!pregunta(s.pregunta_orientadora)) errores.push('paradas.json · ficha_sesion: la pregunta orientadora no va entre signos de interrogación');
    if (!s.fuentes?.length) errores.push('paradas.json · ficha_sesion: sin fuentes');
  }
  if (!conCapa(CAPA_SESION).length) errores.push(`paradas.json: ninguna parada con la capa «${CAPA_SESION}»`);
  if (!conCapa(CAPA_PREGUNTA).length) errores.push(`paradas.json: ninguna parada con la capa «${CAPA_PREGUNTA}»`);

  const t = p.tarea;
  if (!t) errores.push('paradas.json · tarea: falta el bloque');
  else {
    for (const k of ['titulo', 'producto', 'estado_texto']) if (!t[k]?.trim()) errores.push(`paradas.json · tarea: falta «${k}»`);
    if (!t.consigna?.length || t.consigna.some((x) => typeof x !== 'string' || !x.trim())) errores.push('paradas.json · tarea: consigna vacía o con puntos sin texto');
    if (!t.fuentes?.length) errores.push('paradas.json · tarea: sin fuentes');
  }
  if (!conCapa(CAPA_TAREA).length) errores.push(`paradas.json: ninguna parada con la capa «${CAPA_TAREA}»`);

  const conActividad = paradas.filter((x) => x.actividad);
  if (conActividad.length !== 1) errores.push(`paradas.json: ${conActividad.length} paradas con bloque «actividad» (se espera una)`);
  for (const x of conActividad) {
    const donde = `paradas.json · ${x.id} · actividad`;
    const a = x.actividad;
    if (x.estado?.modo !== 'actividad') errores.push(`${donde}: la parada no está en modo actividad`);
    if (!a.rotulo?.trim()) errores.push(`${donde}: falta «rotulo»`);
    if (!pregunta(a.pregunta)) errores.push(`${donde}: la pregunta no va entre signos de interrogación`);
    const sec = a.secuencia ?? [];
    if (!sec.length) errores.push(`${donde}: secuencia vacía`);
    for (const id of sec) if (!condiciones.has(id)) errores.push(`${donde}: condición desconocida «${id}» en la secuencia`);
    if (new Set(sec).size !== sec.length) errores.push(`${donde}: condición repetida en la secuencia`);
  }

  const metas = (p.momentos ?? []).map((m) => m.meta);
  const previo = p.aviso_previo_minutos;
  if (!(previo > 0) || previo >= Math.min(...metas)) errores.push(`paradas.json: aviso_previo_minutos «${previo}» debe ser positivo y menor que toda meta`);
  return { errores };
}
