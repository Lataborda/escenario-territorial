// Mecanismos de bloqueo del régimen (capa «mecanismos_bloqueo», etapa 11.b, P15): los cinco mecanismos de retornos
// crecientes de adopción (Magrini et al., con base en Arthur 1989), cada uno con su rótulo sobre el elemento de la
// maqueta donde se lee; el lindero del predio cañero resaltado; y el abastecimiento del ingenio, arcos desde lotes
// proveedores de la matriz (posición propuesta) hasta el ingenio. Un rótulo va sobre un ancla («en»), entre dos
// anclas («entre») o en un punto del plano («punto»), como en lentes.js. Capa quieta, sin cambio con el escenario.
// Datos en contenido/actores.json (bloqueo).
import * as THREE from 'three';
import contenido from '../../contenido/actores.json';
import { aMundoX, aMundoZ } from '../terreno/plano.js';
import { crearTrazo } from '../escena/lineas.js';
import { crearNube } from '../flujos/particulas.js';
import { arco, crearRuta, segmentosDe } from '../flujos/curvas.js';
import { crearLindero } from './lindero.js';
import { sitioRotulo } from './lentes.js';
import { ALTO_NODO } from './mercados.js';
import { ESTILO } from './estilo.js';

const ALTO_ROTULO = 20;
const datos = contenido.bloqueo;

/** superficie, altura y ancla: consultas del terreno. */
export function crearBloqueo({ superficie, altura, ancla }) {
  const lindero = crearLindero({
    superficie,
    altura,
    bloque: { capa: datos.capa, fincas: datos.fincas, rotulos: [] },
    nombre: 'bloqueo',
    estilo: ESTILO.lindero,
  });

  // Abastecimiento: un arco por proveedor (ancla o punto del plano) hacia el ingenio.
  const estilo = ESTILO.abastecimiento;
  const destino = ancla(datos.abastecimiento.destino);
  const proveedores = datos.abastecimiento.proveedores
    .map((p) => (p.ancla ? ancla(p.ancla) : { x: aMundoX(p.x), z: aMundoZ(p.z) }))
    .filter(Boolean);
  const arcos = destino ? proveedores.map((p) => arco(p, destino, superficie, { alto: ALTO_NODO, ...estilo.arco })) : [];
  const trazo = crearTrazo('bloqueo-abastecimiento', altura, estilo.linea);
  trazo.fijarPuntos(arcos.flatMap((r) => segmentosDe(r)));
  const cuentas = crearNube('bloqueo-abastecimiento', estilo);
  cuentas.fijar(arcos.map((ruta) => ({ ruta })), 1);
  cuentas.avanzar(0);
  // Nodos del régimen: proveedores e ingenio.
  const nodos = crearNube('bloqueo-regimen', ESTILO.regimen);
  nodos.fijar([...proveedores, ...(destino ? [destino] : [])].map((n) => ({ ruta: crearRuta([[n.x, superficie(n.x, n.z) + ALTO_NODO, n.z]]) })), 1);
  nodos.avanzar(0);

  const grupo = new THREE.Group();
  grupo.name = 'actores-bloqueo';
  grupo.add(lindero.grupo, trazo.grupo, cuentas.puntos, nodos.puntos);

  const rotulos = datos.mecanismos
    .map((m) => {
      const s = sitioRotulo(m, ancla);
      return s ? { ...m, punto: [s.x, superficie(s.x, s.z) + (m.lado === 'abajo' ? 0 : ALTO_ROTULO), s.z] } : null;
    })
    .filter(Boolean);
  return {
    capa: datos.capa,
    grupo,
    nubes: [cuentas, nodos],
    rotulos,
    aplicar() {},
    datos: () => ({
      mecanismos: rotulos.map((r) => r.id),
      fincas: datos.fincas,
      proveedores: proveedores.length,
      arcos: arcos.length,
      segmentos: lindero.datos().segmentos + trazo.cantidad(),
    }),
  };
}
