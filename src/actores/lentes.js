// Lentes de lectura del territorio (etapa 11.a, P14): una capa por lente («lente_l1» a «lente_l4»), con sus
// resaltados (lindero de las fincas que la lente nombra, polígono del territorio delimitado) y sus rótulos. Datos en
// contenido/escenarios.json (lentes[].escena). Un rótulo va sobre un ancla («en»), entre dos anclas («entre») o en
// un punto del plano («punto», de 0 a 1). Capas quietas, sin cambio con el escenario.
import * as THREE from 'three';
import contenido from '../../contenido/escenarios.json';
import { aMundoX, aMundoZ } from '../terreno/plano.js';
import { crearTrazo } from '../escena/lineas.js';
import { crearLindero } from './lindero.js';
import { ESTILO } from './estilo.js';

const ALTO_ROTULO = 20;
const ALTO_POLIGONO = 1.8;

const enPlano = ([u, v]) => ({ x: aMundoX(u), z: aMundoZ(v) });

/** Sitio (x, z) de un rótulo: punto del plano, ancla «en» o punto medio de las anclas «entre». También en bloqueo.js. */
export function sitioRotulo(r, ancla) {
  if (r.punto) return enPlano(r.punto);
  const anclas = (r.entre ?? [r.en]).map((id) => ancla(id));
  if (anclas.some((a) => !a)) return null;
  return { x: anclas.reduce((s, a) => s + a.x, 0) / anclas.length, z: anclas.reduce((s, a) => s + a.z, 0) / anclas.length };
}

/** superficie, altura y ancla: consultas del terreno. Devuelve una capa por lente con escena. */
export function crearLentes({ superficie, altura, ancla }) {
  const sitio = (r) => sitioRotulo(r, ancla);
  return contenido.lentes
    .filter((l) => l.escena)
    .map((l) => {
      const e = l.escena;
      const grupo = new THREE.Group();
      grupo.name = `lente-${l.id}`;
      // Fincas resaltadas: el mismo dibujo del lindero, sin sus rótulos.
      const fincas = e.fincas?.length
        ? crearLindero({ superficie, altura, bloque: { capa: e.capa, fincas: e.fincas, rotulos: [] }, nombre: `lente-${l.id}`, estilo: ESTILO.islas })
        : null;
      if (fincas) grupo.add(fincas.grupo);
      // Polígono cerrado del territorio delimitado.
      let lados = 0;
      if (e.poligono?.length > 2) {
        const p = e.poligono.map(enPlano);
        const segmentos = p.map((a, i) => {
          const b = p[(i + 1) % p.length];
          return [a.x, a.z, b.x, b.z];
        });
        const trazo = crearTrazo(`lente-${l.id}-poligono`, altura, { ...ESTILO.lente_territorio.linea, alto: ALTO_POLIGONO });
        trazo.fijar(segmentos);
        grupo.add(trazo.grupo);
        lados = segmentos.length;
      }
      const rotulos = (e.rotulos ?? [])
        .map((r) => {
          const s = sitio(r);
          return s ? { ...r, punto: [s.x, superficie(s.x, s.z) + (r.lado === 'abajo' ? 0 : ALTO_ROTULO), s.z] } : null;
        })
        .filter(Boolean);
      return {
        capa: e.capa,
        grupo,
        nubes: [],
        rotulos,
        aplicar() {},
        datos: () => ({ lente: l.id, fincas: e.fincas ?? [], lados, rotulos: rotulos.length }),
      };
    });
}
