// Lentes, capa histórica y flujos de conocimiento (etapa 11.a) en contenido/: capas conocidas, anclas de los rótulos,
// puntos del plano, textos de la ficha de la lente y del contraste, y años con texto y fuente.
const MAXIMO_ROTULOS = 7;

export function revisarLentes(datos) {
  const errores = [];
  const capas = new Set((datos.territorio?.capas ?? []).map((c) => c.id));
  const anclas = new Set((datos.territorio?.entidades ?? []).map((e) => e.id));
  const e = datos.escenarios ?? {};
  const capa = (id, donde) => {
    if (!capas.has(id)) errores.push(`${donde}: capa desconocida «${id}»`);
  };
  const rotulos = (lista, donde) => {
    if ((lista ?? []).length > MAXIMO_ROTULOS) errores.push(`${donde}: más de ${MAXIMO_ROTULOS} rótulos`);
    for (const r of lista ?? []) {
      const aqui = `${donde} · ${r.id}`;
      if (!r.titulo?.trim()) errores.push(`${aqui}: rótulo sin título`);
      const sitios = [r.en, r.ancla, ...(r.entre ?? [])].filter(Boolean);
      for (const s of sitios) if (!anclas.has(s)) errores.push(`${aqui}: ancla desconocida «${s}»`);
      if (r.punto && !(r.punto.length === 2 && r.punto.every((v) => typeof v === 'number'))) errores.push(`${aqui}: punto mal formado`);
      if (!sitios.length && !r.punto) errores.push(`${aqui}: sin ancla ni punto`);
    }
  };
  for (const l of e.lentes ?? []) {
    const donde = `escenarios.json · lentes · ${l.id}`;
    for (const k of ['numero', 'nombre', 'territorio', 'resalta']) if (!l[k]?.trim()) errores.push(`${donde}: falta «${k}»`);
    if (!l.fuentes?.length) errores.push(`${donde}: sin fuentes`);
    if (!l.escena) continue;
    capa(l.escena.capa, donde);
    for (const f of l.escena.fincas ?? []) if (!anclas.has(f)) errores.push(`${donde}: finca desconocida «${f}»`);
    if (l.escena.poligono && l.escena.poligono.length < 3) errores.push(`${donde}: polígono con menos de tres vértices`);
    rotulos(l.escena.rotulos, donde);
  }
  for (const k of ['territorio', 'resalta', 'contraste', 'frente_a']) if (!e.textos_lente?.[k]?.trim()) errores.push(`escenarios.json · textos_lente: falta «${k}»`);
  const c = e.contraste_lentes;
  if (c) {
    capa(c.capa, 'escenarios.json · contraste_lentes');
    for (const k of ['cita', 'traduccion', 'titulo_contraste', 'nota_contraste']) if (!c[k]?.trim()) errores.push(`escenarios.json · contraste_lentes: falta «${k}»`);
    if ((c.fuentes ?? []).length < 2) errores.push('escenarios.json · contraste_lentes: se esperan las fuentes de la cita y del contraste');
  }
  const h = e.capa_historica;
  if (h) {
    capa(h.capa, 'escenarios.json · capa_historica');
    if (!h.ilustrativo?.trim()) errores.push('escenarios.json · capa_historica: falta la nota de valores ilustrativos');
    for (const a of h.anios ?? []) if (!a.texto?.trim() || !a.fuentes?.length) errores.push(`escenarios.json · capa_historica · ${a.id}: sin texto o sin fuentes`);
  }
  const k = datos.procesos?.conocimiento;
  if (k) {
    const donde = 'procesos.json · conocimiento';
    capa(k.capa, donde);
    if (!anclas.has(k.origen)) errores.push(`${donde}: origen desconocido «${k.origen}»`);
    if (!(k.destinos ?? []).length) errores.push(`${donde}: sin destinos`);
    for (const d of k.destinos ?? []) {
      const fuera = d.x < 0 || d.x > 1 || d.z < 0 || d.z > 1;
      if (!fuera) errores.push(`${donde} · ${d.id}: el destino debe quedar fuera de la maqueta`);
    }
    rotulos(k.rotulos, donde);
  }
  return { errores, avisos: [] };
}
