// Interfaz sobre la escena: botonera, panel de condiciones, ficha, indicador de momento, leyendas, usos de la finca, rótulo del esquema
// y avisos.
// Tecla H: oculta o muestra todo.
import './interfaz.css';
import territorio from '../../contenido/territorio.json';
import { obtener, suscribir } from '../estado.js';
import { crearBotonera } from './botonera.js';
import { crearFicha } from './ficha.js';
import { crearMomentos } from './momentos.js';
import { crearLeyenda } from './leyenda.js';
import { crearCapas } from './capas.js';
import { crearEap } from './eap.js';
import { crearMateria } from './materia.js';
import { crearInteracciones } from './interacciones.js';
import { crearLeyendaFlujos } from './flujos.js';
import { CAPA_ACTORES_EFECTO, categoriasPorEfecto } from '../actores/efectos.js';
import { crearEscalaMinima } from './escala-minima.js';
import { crearCondiciones } from './condiciones.js';
import { crearDiagrama } from './diagrama.js';
import { crearLente } from './lente.js';
import { crearHistoria } from './historia.js';
import { crearTape } from './tape.js';
import { crearSesion } from './sesion.js';
import { crearTarea } from './tarea.js';
import { crearPregunta } from './pregunta.js';
import actores from '../../contenido/actores.json';
import { ESTILO as ESTILO_RED } from '../actores/estilo.js';

const DURACION_AVISO_MS = 8000;

// Un módulo de interfaz que falla se registra y deja seguir al resto.
function montar(nombre, crear, contenedor) {
  try {
    crear(contenedor);
  } catch (error) {
    console.error(`Interfaz ${nombre}:`, error);
  }
}

function crearAviso(contenedor) {
  const titulo = document.createElement('strong');
  const texto = document.createElement('pre');
  contenedor.append(titulo, texto);
  let temporizador = null;
  suscribir('aviso', ({ aviso }) => {
    clearTimeout(temporizador);
    contenedor.hidden = !aviso;
    if (!aviso) return;
    titulo.textContent = aviso.titulo;
    texto.textContent = aviso.texto ?? '';
    texto.hidden = !aviso.texto;
    // El temporizador solo oculta el aviso: no cambia parada, escala ni cámara.
    temporizador = setTimeout(() => {
      contenedor.hidden = true;
    }, DURACION_AVISO_MS);
  });
}

export function crearInterfaz(raiz) {
  const parte = (clase, etiqueta = 'div') => {
    const e = document.createElement(etiqueta);
    e.className = clase;
    raiz.append(e);
    return e;
  };
  montar('momentos', crearMomentos, parte('momentos', 'header'));
  const botonera = parte('botonera', 'nav');
  botonera.setAttribute('aria-label', 'Escalas');
  montar('botonera', crearBotonera, botonera);
  // Panel de condiciones de la teoría de cambio: ocupa el lugar de la botonera mientras está abierto.
  montar('condiciones', crearCondiciones, parte('condiciones', 'aside'));
  // Ficha de la lente de lectura (P14), en el mismo lugar.
  montar('lente', crearLente, parte('lente', 'aside'));
  // Ficha del año de la capa histórica (P16), en el mismo lugar.
  montar('historia', crearHistoria, parte('lente historia', 'aside'));
  // Panel de TAPE (P23, etapa 11.c), en el mismo lugar.
  montar('tape', crearTape, parte('lente tape', 'aside'));
  // Ficha de sesión (P01) y tarea auténtica (P26), etapa 12, en el mismo lugar.
  montar('ficha de sesión', crearSesion, parte('lente sesion', 'aside'));
  montar('tarea', crearTarea, parte('lente tarea', 'aside'));
  // Pregunta en pantalla (P02, P19 y P26), arriba al centro.
  montar('pregunta', crearPregunta, parte('pregunta', 'aside'));
  const ficha = parte('ficha', 'aside');
  ficha.setAttribute('aria-live', 'polite');
  montar('ficha', crearFicha, ficha);
  // Columna derecha: leyenda de coberturas, leyenda de capas, leyenda de flujos, leyenda de la red de actores, escala mínima de cada proceso,
  // índice EAP, interacciones del lote y materia orgánica.
  const columna = parte('columna-derecha');
  const enColumna = (clase) => {
    const e = document.createElement('aside');
    e.className = clase;
    columna.append(e);
    return e;
  };
  montar('leyenda', crearLeyenda, enColumna('leyenda'));
  montar('capas', crearCapas, columna);
  montar('leyenda de flujos', crearLeyendaFlujos, columna);
  // La capa de actores por efecto solo cuenta para las categorías que tienen marcador (etapa 11.a).
  const cuentaRed = (capa, id, e) => capa !== CAPA_ACTORES_EFECTO || categoriasPorEfecto(e.condiciones).has(id);
  montar('leyenda de la red', (c) => crearLeyendaFlujos(c, { leyenda: actores.red.leyenda, estilo: ESTILO_RED, clase: 'red', cuenta: cuentaRed }), columna);
  montar('escala mínima', crearEscalaMinima, columna);
  montar('índice EAP', crearEap, columna);
  montar('interacciones', crearInteracciones, columna);
  montar('materia orgánica', crearMateria, columna);
  parte('rotulo-esquema').textContent = territorio.rotulo;
  const aviso = parte('aviso-autor');
  aviso.hidden = true;
  montar('aviso', crearAviso, aviso);
  // Diagrama de la teoría de cambio: superposición a la derecha del panel de condiciones (tecla D).
  montar('diagrama', crearDiagrama, raiz);

  const visibilidad = ({ interfaz }) => raiz.classList.toggle('oculta', !interfaz);
  suscribir('interfaz', visibilidad);
  visibilidad(obtener());
}
