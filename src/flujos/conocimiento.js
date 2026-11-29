// Flujos de conocimiento (capa «flujos_conocimiento», etapa 11.a, vista S1 de P17): arcos con partículas desde la
// finca faro hacia fuera de la maqueta, más allá del borde. Escalamiento vertical: el conocimiento sale del
// territorio y la geometría de la matriz permanece. Origen, destinos y rótulos en contenido/procesos.json
// (conocimiento). No cambia con el escenario.
import * as THREE from 'three';
import contenido from '../../contenido/procesos.json';
import { aMundoX, aMundoZ } from '../terreno/plano.js';
import { crearTrazo } from '../escena/lineas.js';
import { crearNube } from './particulas.js';
import { arco, segmentosDe } from './curvas.js';
import { ESTILO } from './estilo.js';

const ALTO = 4;
const ALTO_ROTULO = 20;
const datos = contenido.conocimiento;

/** superficie, altura y ancla: consultas del terreno. */
export function crearConocimiento({ superficie, altura, ancla }) {
  const o = ancla(datos.origen);
  const origen = { x: o.x, z: o.z };
  // Fuera de la maqueta el terreno no tiene altura: el arco termina a la altura del borde más cercano.
  const borde = (x, z) => superficie(Math.max(aMundoX(0), Math.min(aMundoX(1), x)), Math.max(aMundoZ(0), Math.min(aMundoZ(1), z)));
  const rutas = datos.destinos.map((d) => arco(origen, { x: aMundoX(d.x), z: aMundoZ(d.z) }, borde, { alto: ALTO, flecha: 0.22, lado: 0.4 }));
  const nube = crearNube('conocimiento', ESTILO.conocimiento);
  const trazo = crearTrazo('conocimiento', altura, ESTILO.conocimiento.linea);
  trazo.fijarPuntos(rutas.flatMap((r) => segmentosDe(r)));
  const grupo = new THREE.Group();
  grupo.name = 'flujos-conocimiento';
  grupo.add(trazo.grupo, nube.puntos);

  const puntoDe = (r) => {
    const p = r.ancla ? ancla(r.ancla) : { x: aMundoX(r.punto[0]), z: aMundoZ(r.punto[1]) };
    return [p.x, superficie(p.x, p.z) + (r.lado === 'abajo' ? 0 : ALTO_ROTULO), p.z];
  };

  return {
    capa: datos.capa,
    grupo,
    nubes: [nube],
    rotulos: datos.rotulos.map((r) => ({ ...r, punto: puntoDe(r) })),
    aplicar(escenario, factor) {
      nube.fijar(rutas.map((ruta) => ({ ruta })), factor);
    },
    datos: () => ({ destinos: rutas.length, segmentos: trazo.cantidad(), particulas: nube.cantidad() }),
  };
}
