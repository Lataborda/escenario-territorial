// Ficha de la lente de lectura (etapa 11.a, P14): a la izquierda, en el lugar de la botonera, con el número y el
// nombre de la lente activa («lente» del estado), qué es territorio para ella, qué resalta la maqueta y sus fuentes.
// Con la capa del contraste, añade la cita de Magrini et al. (traducción propia) frente al título y la tabla 1 de
// Giraldo y Rosset (2018). Textos en contenido/escenarios.json (lentes, textos_lente, contraste_lentes). No se
// muestra con el panel de condiciones abierto, que ocupa el mismo lugar.
import './lente.css';
import contenido from '../../contenido/escenarios.json';
import { obtener, suscribir } from '../estado.js';
import { panelAbierto } from '../reglas/reglas.js';
import { abreviarFuentes } from './fuentes.js';

const LENTES = new Map(contenido.lentes.map((l) => [l.id, l]));
const T = contenido.textos_lente;
const C = contenido.contraste_lentes;

function elemento(etiqueta, clase, texto) {
  const e = document.createElement(etiqueta);
  if (clase) e.className = clase;
  if (texto != null) e.textContent = texto;
  return e;
}

const textoFuentes = (referencias) => abreviarFuentes(referencias).map((f) => f.texto).join(' · ');

function campo(etiqueta) {
  const p = elemento('p', 'lente-campo');
  const valor = elemento('span');
  p.append(elemento('span', 'lente-etiqueta', etiqueta), valor);
  return { p, valor };
}

export function crearLente(panel) {
  panel.hidden = true;
  const titulo = elemento('h2', 'lente-titulo');
  const territorio = campo(T.territorio);
  const resalta = campo(T.resalta);
  const fuentes = elemento('p', 'lente-fuentes');

  // Contraste del cierre: cita y título con su fuente.
  const contraste = elemento('div', 'lente-contraste');
  const [deCita, deTitulo] = abreviarFuentes(C.fuentes);
  const cita = elemento('blockquote', 'lente-cita', C.cita);
  cita.title = C.original;
  contraste.append(
    elemento('p', 'lente-etiqueta', T.contraste),
    cita,
    elemento('p', 'lente-fuente', `${deCita?.texto ?? ''} · ${C.traduccion}`),
    elemento('p', 'lente-frente', T.frente_a),
    elemento('blockquote', 'lente-cita', C.titulo_contraste),
    elemento('p', 'lente-fuente', `${deTitulo?.texto ?? ''}: ${C.nota_contraste}`),
  );
  panel.append(titulo, territorio.p, resalta.p, fuentes, contraste);

  function pintar(e) {
    const l = LENTES.get(e.lente);
    panel.hidden = !l || panelAbierto(e);
    if (panel.hidden) return;
    panel.dataset.lente = l.id;
    titulo.textContent = `${l.numero} ${l.nombre}`;
    territorio.valor.textContent = l.territorio;
    resalta.valor.textContent = l.resalta;
    fuentes.textContent = textoFuentes(l.fuentes);
    // En el paso del contraste, solo el título de la lente y el contraste, para que quepa sin cortes.
    const conContraste = e.capas.includes(C.capa);
    contraste.hidden = !conContraste;
    for (const x of [territorio.p, resalta.p, fuentes]) x.hidden = conContraste;
  }
  suscribir(['lente', 'capas'], pintar);
  pintar(obtener());
}
