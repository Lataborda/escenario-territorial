// Lentes, capa histórica y flujos de conocimiento (etapa 11.a) en contenido/: capas conocidas, anclas de los rótulos,
// puntos del plano, textos de la ficha de la lente y del contraste, y años con texto y fuente. Etapa 11.b: mecanismos
// de bloqueo de actores.json (cinco rótulos con título y texto, fincas, destino y proveedores del abastecimiento).
// Etapa 11.c: escenas de actores.json (capa conocida, fincas, estilo con trazo, fuentes y rótulos) y panel de TAPE de
// medicion.json (diez elementos, uno resaltado, pasos con texto y fuentes).
import { ESTILO } from '../../src/actores/estilo.js';
const MAXIMO_ROTULOS = 7;
const MECANISMOS = 5; // retornos crecientes de adopción (Magrini et al.)
const ELEMENTOS = 10; // elementos de la agroecología en la CAET (Mottet et al. 2020, tabla 3)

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
  const b = datos.actores?.bloqueo;
  if (b) {
    const donde = 'actores.json · bloqueo';
    capa(b.capa, donde);
    if ((b.mecanismos ?? []).length !== MECANISMOS) errores.push(`${donde}: ${(b.mecanismos ?? []).length} mecanismos (se esperan ${MECANISMOS})`);
    for (const m of b.mecanismos ?? []) if (!m.texto?.trim()) errores.push(`${donde} · ${m.id}: rótulo sin texto`);
    rotulos(b.mecanismos, donde);
    for (const f of b.fincas ?? []) if (!anclas.has(f)) errores.push(`${donde}: finca desconocida «${f}»`);
    const ab = b.abastecimiento ?? {};
    if (!anclas.has(ab.destino)) errores.push(`${donde}: destino del abastecimiento desconocido «${ab.destino}»`);
    if (!(ab.proveedores ?? []).length) errores.push(`${donde}: sin proveedores`);
    for (const p of ab.proveedores ?? []) {
      const enPlano = [p.x, p.z].every((v) => typeof v === 'number' && v >= 0 && v <= 1);
      if (p.ancla ? !anclas.has(p.ancla) : !enPlano || p.posicion !== 'propuesta') errores.push(`${donde} · ${p.id}: proveedor sin ancla conocida ni punto del plano con posición propuesta`);
    }
    if (!/ilustrativ/.test(b.nota ?? '')) errores.push(`${donde}: falta la nota de disposición ilustrativa`);
    if (!b.fuentes?.length) errores.push(`${donde}: sin fuentes`);
  }
  for (const x of datos.actores?.escenas ?? []) {
    const donde = `actores.json · escenas · ${x.capa}`;
    capa(x.capa, donde);
    for (const f of x.fincas ?? []) if (!anclas.has(f)) errores.push(`${donde}: finca desconocida «${f}»`);
    if (x.estilo && !ESTILO[x.estilo]?.linea) errores.push(`${donde}: estilo sin trazo «${x.estilo}»`);
    if (!x.fuentes?.length) errores.push(`${donde}: sin fuentes`);
    for (const r of x.rotulos ?? []) if (!r.texto?.trim()) errores.push(`${donde} · ${r.id}: rótulo sin texto`);
    rotulos(x.rotulos, donde);
  }
  const t = datos.medicion?.tape;
  if (t) {
    const donde = 'medicion.json · tape';
    capa(t.capa, donde);
    const ids = (t.paso1?.elementos ?? []).map((x) => x.id);
    if (ids.length !== ELEMENTOS || new Set(ids).size !== ELEMENTOS) errores.push(`${donde}: ${ids.length} elementos (se esperan ${ELEMENTOS} distintos)`);
    if (!ids.includes(t.paso1?.resaltado)) errores.push(`${donde}: elemento resaltado desconocido «${t.paso1?.resaltado}»`);
    for (const k of ['titulo', 'indices']) if (!t.paso1?.[k]?.trim()) errores.push(`${donde} · paso1: falta «${k}»`);
    for (const k of ['titulo', 'texto']) if (!t.paso2?.[k]?.trim()) errores.push(`${donde} · paso2: falta «${k}»`);
    if (!t.nota?.trim() || !(t.fuentes ?? []).length) errores.push(`${donde}: sin nota o sin fuentes`);
  }
  return { errores, avisos: [] };
}
