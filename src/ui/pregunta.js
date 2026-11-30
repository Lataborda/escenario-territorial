// Pregunta en pantalla (etapa 12), arriba al centro, entre el indicador de momento y la leyenda. Con la capa
// «pregunta_detonante» (P02 y P26), la pregunta orientadora de la ficha de sesión; en modo actividad (P19), la pregunta
// de la actividad de la parada. Se oculta con el diagrama de la teoría de cambio abierto. Textos en
// contenido/paradas.json; estilo en sesion.css. Sin estilos propios: el presentador usa preguntaEnPantalla().
import contenido from '../../contenido/paradas.json';
import { obtener, suscribir } from '../estado.js';
import { buscarParada } from '../navegacion/recorrido.js';

export const CAPA_PREGUNTA = 'pregunta_detonante';
const SESION = contenido.ficha_sesion;
const ROTULO_ORIENTADORA = SESION.campos.find((c) => c.clave === 'pregunta_orientadora')?.rotulo ?? '';

/** Pregunta que muestra la vista principal en el estado e: { tipo, rotulo, texto } o null. */
export function preguntaEnPantalla(e) {
  if (e.capas?.includes(CAPA_PREGUNTA)) return { tipo: 'orientadora', rotulo: ROTULO_ORIENTADORA, texto: SESION.pregunta_orientadora };
  const a = buscarParada(e.parada)?.actividad;
  if (e.modo === 'actividad' && a?.pregunta) return { tipo: 'actividad', rotulo: a.rotulo, texto: a.pregunta };
  return null;
}

export function crearPregunta(contenedor) {
  contenedor.hidden = true;
  const rotulo = document.createElement('p');
  rotulo.className = 'pregunta-rotulo';
  const texto = document.createElement('p');
  texto.className = 'pregunta-texto';
  contenedor.append(rotulo, texto);

  function pintar(e) {
    const p = preguntaEnPantalla(e);
    contenedor.hidden = !p || Boolean(e.diagrama);
    contenedor.dataset.tipo = p?.tipo ?? '';
    if (!p) return;
    rotulo.textContent = p.rotulo;
    texto.textContent = p.texto;
  }
  suscribir(['parada', 'capas', 'modo', 'diagrama'], pintar);
  pintar(obtener());
}
