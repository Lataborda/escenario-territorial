// Ficha de sesión (etapa 12, P01): a la izquierda, en el lugar de la botonera, con curso, nivel, sesión, pregunta
// orientadora, resultado de aprendizaje, evaluación y prerrequisitos. Visible con la capa «ficha_sesion»; usa la caja
// de la ficha de la lente (lente.css) y la propia (sesion.css, que también da estilo a la pregunta en pantalla y a la
// tarea). Textos en contenido/paradas.json (ficha_sesion). No se muestra con el panel de condiciones abierto.
import './lente.css';
import './sesion.css';
import contenido from '../../contenido/paradas.json';
import { obtener, suscribir } from '../estado.js';
import { panelAbierto } from '../reglas/reglas.js';
import { abreviarFuentes } from './fuentes.js';

export const CAPA_SESION = 'ficha_sesion';
const S = contenido.ficha_sesion;

function elemento(etiqueta, clase, texto) {
  const e = document.createElement(etiqueta);
  if (clase) e.className = clase;
  if (texto != null) e.textContent = texto;
  return e;
}

export function crearSesion(panel) {
  panel.hidden = true;
  panel.append(elemento('h2', 'lente-titulo', S.titulo));
  for (const c of S.campos) {
    const p = elemento('p', c.clave === 'pregunta_orientadora' ? 'sesion-campo sesion-pregunta' : 'sesion-campo');
    p.dataset.campo = c.clave;
    p.append(elemento('span', 'sesion-rotulo', c.rotulo), ` ${S[c.clave]}`);
    panel.append(p);
  }
  panel.append(elemento('p', 'lente-fuentes', abreviarFuentes(S.fuentes).map((f) => f.texto).join(' · ')));

  function pintar(e) {
    panel.hidden = !e.capas.includes(CAPA_SESION) || panelAbierto(e);
  }
  suscribir(['capas'], pintar);
  pintar(obtener());
}
