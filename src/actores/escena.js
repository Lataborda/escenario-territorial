// Capa de escena desde datos (etapa 11.c, extraída de lentes.js): fincas resaltadas con el dibujo del lindero,
// polígono cerrado de puntos del plano y rótulos. Un rótulo va sobre un ancla («en»), entre dos anclas («entre») o en
// un punto del plano («punto», de 0 a 1). La usan las lentes de P14 (lentes.js) y las escenas de actores.json
// (registro de iniciativas de P24, horizonte territorial e IPPTA de P25; actores.js). Capas quietas, sin cambio con
// el escenario.
import * as THREE from 'three';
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

/**
 * e: { capa, fincas, estilo, poligono, rotulos }; nombre: prefijo de los objetos; superficie, altura y ancla:
 * consultas del terreno. «estilo» es la clave en ESTILO del trazo de las fincas (por omisión, «islas»).
 */
export function crearEscena(e, nombre, { superficie, altura, ancla }) {
  const grupo = new THREE.Group();
  grupo.name = nombre;
  // Fincas resaltadas: el mismo dibujo del lindero, sin sus rótulos.
  const fincas = e.fincas?.length
    ? crearLindero({ superficie, altura, bloque: { capa: e.capa, fincas: e.fincas, rotulos: [] }, nombre, estilo: ESTILO[e.estilo ?? 'islas'] })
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
    const trazo = crearTrazo(`${nombre}-poligono`, altura, { ...ESTILO.lente_territorio.linea, alto: ALTO_POLIGONO });
    trazo.fijar(segmentos);
    grupo.add(trazo.grupo);
    lados = segmentos.length;
  }
  const rotulos = (e.rotulos ?? [])
    .map((r) => {
      const s = sitioRotulo(r, ancla);
      return s ? { ...r, punto: [s.x, superficie(s.x, s.z) + (r.lado === 'abajo' ? 0 : ALTO_ROTULO), s.z] } : null;
    })
    .filter(Boolean);
  return {
    capa: e.capa,
    grupo,
    nubes: [],
    rotulos,
    aplicar() {},
    datos: () => ({ fincas: e.fincas ?? [], lados, rotulos: rotulos.length }),
  };
}
