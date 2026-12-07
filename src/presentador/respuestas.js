// Banco de respuestas para el jurado (etapa 14.a): preguntas de contenido/respuestas.json con su respuesta breve,
// su apoyo, sus fuentes y la parada de apoyo. Se abre con el botón de la barra o la tecla R (solo en esta vista) y
// ocupa el lugar del panel de la parada actual mientras está abierto. «Ir a» lleva la vista principal a la parada.
import './respuestas.css';
import banco from '../../contenido/respuestas.json';
import { elemento, itemsFuentes } from './paneles.js';

function crearRespuesta(r, ordenar) {
  const li = elemento('li', 'respuesta');
  li.dataset.id = r.id;
  const detalle = elemento('details');
  detalle.name = 'respuesta'; // una abierta a la vez
  const resumen = elemento('summary');
  resumen.append(elemento('span', 'respuesta-id', r.id), elemento('span', 'respuesta-pregunta', r.pregunta));
  const cuerpo = elemento('div', 'respuesta-cuerpo');
  cuerpo.append(elemento('p', 'respuesta-texto', r.respuesta));
  if (r.nota) cuerpo.append(elemento('p', 'respuesta-nota', r.nota));
  for (const v of r.verificar ?? []) cuerpo.append(elemento('p', 'respuesta-verificar', `Por verificar: ${v}`));
  const fuentes = elemento('ul', 'actual-fuentes');
  fuentes.append(...itemsFuentes(r.fuentes));
  cuerpo.append(elemento('h2', 'rotulo', 'Fuentes'), fuentes);
  const pie = elemento('div', 'respuesta-pie');
  if (r.parada) {
    const ir = elemento('button', 'boton respuesta-ir', `Ir a ${r.parada}`);
    ir.dataset.parada = r.parada;
    ir.addEventListener('click', () => ordenar('irA', { parada: r.parada }));
    pie.append(ir);
  }
  if (r.estado_texto !== 'revisado') pie.append(elemento('span', 'etiqueta', r.estado_texto));
  cuerpo.append(pie);
  detalle.append(resumen, cuerpo);
  li.append(detalle);
  return li;
}

/** contenedor: panel del banco; boton: botón de la barra; actual: panel de la parada actual, que se oculta. */
export function crearRespuestas(contenedor, { boton, actual, ordenar }) {
  const lista = banco.respuestas ?? [];
  const cabeza = elemento('div', 'actual-cabeza');
  cabeza.append(elemento('h1', 'actual-titulo', 'Banco de respuestas'));
  if (lista.some((r) => r.estado_texto !== 'revisado')) cabeza.append(elemento('span', 'etiqueta', 'borrador'));
  const datos = elemento('p', 'actual-datos', `${lista.length} preguntas del jurado · R para volver a la parada actual`);
  const ol = elemento('ol', 'respuestas-lista');
  ol.append(...lista.map((r) => crearRespuesta(r, ordenar)));
  contenedor.append(cabeza, datos, ol);

  function alternar(abrir = contenedor.hidden) {
    contenedor.hidden = !abrir;
    if (actual) actual.hidden = abrir;
    boton.setAttribute('aria-pressed', String(abrir));
  }
  boton.addEventListener('click', () => alternar());
  alternar(false);
  return { alternar, abierto: () => !contenedor.hidden };
}
