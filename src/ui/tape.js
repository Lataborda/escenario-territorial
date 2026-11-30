// Panel de TAPE (etapa 11.c, P23): a la izquierda, en el lugar de la botonera, con los diez elementos de la
// caracterización de la transición (CAET) y el elemento resaltado con sus índices, la dimensión económica del paso 2,
// la nota y las fuentes. Sin puntajes. Visible con la capa «mesmis_tape»; usa el estilo de la ficha de la lente
// (lente.css) y el propio (tape.css). Textos en contenido/medicion.json (tape). No se muestra con el panel de
// condiciones abierto.
import './lente.css';
import './tape.css';
import contenido from '../../contenido/medicion.json';
import { obtener, suscribir } from '../estado.js';
import { panelAbierto } from '../reglas/reglas.js';
import { abreviarFuentes } from './fuentes.js';

const T = contenido.tape;
export const CAPA_TAPE = T.capa;

function elemento(etiqueta, clase, texto) {
  const e = document.createElement(etiqueta);
  if (clase) e.className = clase;
  if (texto != null) e.textContent = texto;
  return e;
}

export function crearTape(panel) {
  panel.hidden = true;
  const lista = elemento('ol', 'tape-elementos');
  for (const x of T.paso1.elementos) {
    const li = elemento('li', x.id === T.paso1.resaltado ? 'tape-elemento tape-resaltado' : 'tape-elemento', x.nombre);
    li.dataset.elemento = x.id;
    lista.append(li);
  }
  panel.append(
    elemento('h2', 'lente-titulo', T.titulo),
    elemento('p', 'lente-campo', T.subtitulo),
    elemento('p', 'lente-etiqueta', T.paso1.titulo),
    lista,
    elemento('p', 'tape-indices', T.paso1.indices),
    elemento('p', 'lente-etiqueta', T.paso2.titulo),
    elemento('p', 'lente-campo', T.paso2.texto),
    elemento('p', 'lente-fuentes', abreviarFuentes(T.fuentes).map((f) => f.texto).join(' · ')),
    elemento('p', 'lente-fuente', T.nota),
  );

  function pintar(e) {
    panel.hidden = !e.capas.includes(CAPA_TAPE) || panelAbierto(e);
  }
  suscribir(['capas'], pintar);
  pintar(obtener());
}
