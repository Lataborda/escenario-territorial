// Tarea auténtica (etapa 12, P26): a la izquierda, en el lugar de la botonera, con la consigna numerada, el producto y
// la fuente. Visible con la capa «tarea»; caja de lente.css y estilo de sesion.css. Textos en contenido/paradas.json
// (tarea). No se muestra con el panel de condiciones abierto.
import './lente.css';
import './sesion.css';
import contenido from '../../contenido/paradas.json';
import { obtener, suscribir } from '../estado.js';
import { panelAbierto } from '../reglas/reglas.js';
import { abreviarFuentes } from './fuentes.js';

export const CAPA_TAREA = 'tarea';
const T = contenido.tarea;

function elemento(etiqueta, clase, texto) {
  const e = document.createElement(etiqueta);
  if (clase) e.className = clase;
  if (texto != null) e.textContent = texto;
  return e;
}

export function crearTarea(panel) {
  panel.hidden = true;
  const consigna = elemento('ol', 'tarea-consigna');
  consigna.append(...T.consigna.map((x) => elemento('li', 'tarea-punto', x)));
  panel.append(
    elemento('h2', 'lente-titulo', T.titulo),
    consigna,
    elemento('p', 'tarea-producto', T.producto),
    elemento('p', 'lente-fuentes', abreviarFuentes(T.fuentes).map((f) => f.texto).join(' · ')),
  );

  function pintar(e) {
    panel.hidden = !e.capas.includes(CAPA_TAREA) || panelAbierto(e);
  }
  suscribir(['capas'], pintar);
  pintar(obtener());
}
