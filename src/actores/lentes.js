// Lentes de lectura del territorio (etapa 11.a, P14): una capa por lente («lente_l1» a «lente_l4»), con sus
// resaltados (lindero de las fincas que la lente nombra, polígono del territorio delimitado) y sus rótulos. Datos en
// contenido/escenarios.json (lentes[].escena). El dibujo es el de escena.js (etapa 11.c). Capas quietas, sin cambio
// con el escenario.
import contenido from '../../contenido/escenarios.json';
import { crearEscena } from './escena.js';

/** superficie, altura y ancla: consultas del terreno. Devuelve una capa por lente con escena. */
export function crearLentes(consultas) {
  return contenido.lentes
    .filter((l) => l.escena)
    .map((l) => {
      const capa = crearEscena(l.escena, `lente-${l.id}`, consultas);
      const datos = capa.datos;
      return { ...capa, datos: () => ({ lente: l.id, ...datos() }) };
    });
}
