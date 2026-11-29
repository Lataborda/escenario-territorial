// Ficha del año de la capa histórica (etapa 11.a, P16): a la izquierda, en el lugar de la botonera, con el año,
// el texto y la fuente de contenido/escenarios.json (capa_historica.anios) y la nota de valores ilustrativos. Usa el
// estilo de la ficha de la lente (lente.css). No se muestra con el panel de condiciones abierto.
import './lente.css';
import contenido from '../../contenido/escenarios.json';
import { obtener, suscribir } from '../estado.js';
import { panelAbierto } from '../reglas/reglas.js';
import { CAPA_HISTORICA } from '../coberturas/historia.js';
import { abreviarFuentes } from './fuentes.js';

const H = contenido.capa_historica;
const ANIOS = new Map(H.anios.map((a) => [a.id, a]));

function elemento(etiqueta, clase, texto) {
  const e = document.createElement(etiqueta);
  if (clase) e.className = clase;
  if (texto != null) e.textContent = texto;
  return e;
}

export function crearHistoria(panel) {
  panel.hidden = true;
  const titulo = elemento('h2', 'lente-titulo');
  const texto = elemento('p', 'lente-campo');
  const fuentes = elemento('p', 'lente-fuentes');
  const nota = elemento('p', 'lente-fuente', H.ilustrativo);
  panel.append(titulo, texto, fuentes, nota);

  function pintar(e) {
    const a = ANIOS.get(e.anio);
    panel.hidden = !a || !e.capas.includes(CAPA_HISTORICA) || panelAbierto(e);
    if (panel.hidden) return;
    panel.dataset.anio = a.id;
    titulo.textContent = a.rotulo;
    texto.textContent = a.texto;
    fuentes.textContent = abreviarFuentes(a.fuentes).map((f) => f.texto).join(' · ');
  }
  suscribir(['anio', 'capas'], pintar);
  pintar(obtener());
}
