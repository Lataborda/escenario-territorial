// Vista del presentador (presentador.html). Refleja el estado que publica la vista principal y le envía
// órdenes por BroadcastChannel. No anima nada ni cambia la parada por su cuenta.
import '../tipografias.css';
import './presentador.css';
import './paneles.css';
import contenido from '../../contenido/paradas.json';
import { cambiar, suscribir } from '../estado.js';
import { MOMENTOS, buscarParada } from '../navegacion/recorrido.js';
import { crearCanal, CLAVES_PUBLICADAS } from './canal.js';
import { esNivel, NOMBRE_CALIDAD } from '../calidad.js';
import { crearActual, crearSiguiente, crearIndice, crearControles } from './paneles.js';
import { crearCronometro, crearVistaCronometro } from './cronometro.js';
import { crearActividad } from './actividad.js';
import { crearAlertas } from './alertas.js';
import { crearRespuestas } from './respuestas.js';

const LATIDO_MS = 2000;
const SIN_RESPUESTA_MS = 5000;

const TECLAS = {
  ArrowRight: ['siguiente'],
  ' ': ['siguiente'],
  PageDown: ['siguiente'],
  ArrowLeft: ['anterior'],
  PageUp: ['anterior'],
  o: ['libre'],
  h: ['alternar', { clave: 'interfaz' }],
  v: ['calidad'],
  m: ['alternar', { clave: 'miniatura' }],
  t: ['panel'],
  d: ['diagrama'],
};
MOMENTOS.forEach((m, n) => (TECLAS[String(n)] = ['momento', { n }]));

function seccion(padre, clase, etiqueta = 'section') {
  const e = document.createElement(etiqueta);
  e.className = clase;
  padre.append(e);
  return e;
}

// Solo las claves publicadas y con el tipo esperado pasan al almacén del presentador.
function filtrar(estado = {}) {
  const tipos = { parada: 'string', paso: 'number', escala: 'string', modo: 'string', interfaz: 'boolean', calidad: 'string', miniatura: 'boolean', diagrama: 'boolean', condiciones: 'textos', capas: 'textos' };
  const valido = (k, v) =>
    tipos[k] === 'textos' ? Array.isArray(v) && v.every((x) => typeof x === 'string') : typeof v === tipos[k] && (k !== 'calidad' || esNivel(v));
  return Object.fromEntries(CLAVES_PUBLICADAS.filter((k) => valido(k, estado[k])).map((k) => [k, estado[k]]));
}

function montar(nombre, crear) {
  try {
    return crear();
  } catch (error) {
    console.error(`Presentador, ${nombre}:`, error);
    return null;
  }
}

function iniciar(raiz) {
  const canal = crearCanal();
  const ordenar = (accion, datos = {}) => canal.enviar({ tipo: 'orden', accion, ...(datos ?? {}) });

  const barra = seccion(raiz, 'barra', 'header');
  const conexion = seccion(barra, 'conexion', 'div');
  const derecha = seccion(barra, 'barra-derecha', 'div');
  const vistaEstado = seccion(derecha, 'barra-estado', 'div');
  const rejilla = seccion(raiz, 'rejilla', 'main');
  const panelActual = seccion(rejilla, 'panel actual');
  const actual = montar('actual', () => crearActual(panelActual));
  // Actividad (etapa 12): condiciones operables con el panel abierto en la vista principal.
  if (actual) montar('actividad', () => crearActividad(actual.ranura, ordenar));
  // Banco de respuestas para el jurado (etapa 14.a): en el lugar del panel actual mientras está abierto (tecla R).
  const respuestas = montar('respuestas', () => {
    const boton = seccion(derecha, 'boton boton-respuestas', 'button');
    boton.type = 'button';
    boton.textContent = 'Respuestas (R)';
    return crearRespuestas(seccion(rejilla, 'panel respuestas'), { boton, actual: panelActual, ordenar });
  });
  const columna = seccion(rejilla, 'columna', 'div');
  const panelCrono = seccion(columna, 'panel cronometro');
  // Alertas por momento (etapa 12), sobre el cronómetro.
  const alertas = montar('alertas', () => crearAlertas(seccion(panelCrono, 'crono-alerta', 'div'), { momentos: MOMENTOS, tolerancia: contenido.tolerancia_minutos, previo: contenido.aviso_previo_minutos }));
  montar('siguiente', () => crearSiguiente(seccion(columna, 'panel siguiente'), ordenar));
  montar('controles', () => crearControles(seccion(columna, 'panel controles'), ordenar));
  montar('índice', () => crearIndice(seccion(columna, 'panel indice'), ordenar));

  const cronometro = crearCronometro({ momentos: MOMENTOS, tolerancia: contenido.tolerancia_minutos });
  const vistaCrono = montar('cronómetro', () =>
    crearVistaCronometro(panelCrono, cronometro, {
      duracionTotal: contenido.duracion_total,
      ensayoObjetivo: contenido.ensayo_objetivo,
      tolerancia: contenido.tolerancia_minutos,
      // Con retraso acumulado, las paradas saltables se resaltan en el índice y en «Siguiente».
      alPintar: (l) => {
        raiz.dataset.retraso = l.retraso ? 'si' : 'no';
        alertas?.pintar(l);
      },
    }),
  );
  suscribir('parada', ({ parada }) => {
    cronometro.cambiarMomento(buscarParada(parada)?.momento);
    vistaCrono?.pintar();
  });

  suscribir(['modo', 'interfaz', 'calidad', 'escala'], (e) => {
    const modo = { recorrido: 'Recorrido', libre: 'Modo libre', actividad: 'Actividad', autor: 'Modo autor' }[e.modo] ?? e.modo;
    vistaEstado.textContent = [modo, `escala ${e.escala}`, e.interfaz ? 'interfaz visible' : 'interfaz oculta', e.calidad !== 'alta' ? NOMBRE_CALIDAD[e.calidad].toLowerCase() : null]
      .filter(Boolean)
      .join(' · ');
  });

  // Conexión: saludo periódico; la vista principal responde con su estado.
  let ultimo = -Infinity;
  const marcarConexion = (si) => {
    raiz.dataset.conexion = si ? 'si' : 'no';
    conexion.textContent = !canal.activo
      ? 'Este navegador no admite la sincronización'
      : si
        ? 'Vista principal conectada'
        : 'Sin vista principal: abrir la dirección principal en otra pestaña';
  };
  canal.alRecibir((m) => {
    if (m.tipo !== 'estado') return;
    ultimo = Date.now();
    marcarConexion(true);
    cambiar(filtrar(m.estado));
  });
  const latido = () => {
    canal.enviar({ tipo: 'hola' });
    if (Date.now() - ultimo > SIN_RESPUESTA_MS) marcarConexion(false);
  };
  marcarConexion(false);
  latido();
  setInterval(latido, LATIDO_MS);

  window.addEventListener('keydown', (evento) => {
    if (evento.ctrlKey || evento.metaKey || evento.altKey || evento.repeat) return;
    const tecla = evento.key.length === 1 ? evento.key.toLowerCase() : evento.key;
    // R abre y cierra el banco de respuestas; no se envía a la vista principal.
    if (tecla === 'r' && respuestas) {
      evento.preventDefault();
      respuestas.alternar();
      return;
    }
    const orden = TECLAS[tecla];
    if (!orden) return;
    evento.preventDefault();
    ordenar(...orden);
  });

  // Para la verificación automática.
  window.presentador = { cronometro: () => cronometro.leer(), respuestas: () => respuestas?.abierto() ?? null };
  document.documentElement.dataset.listo = '1';
}

iniciar(document.getElementById('presentador'));
