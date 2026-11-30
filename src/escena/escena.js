// Renderizador, cámara, luces, controles de órbita y ciclo de dibujo. Luz de diorama (etapa 5.c.c): sol cálido con
// sombra suave, cielo claro, viento (viento.js) y posproceso con oclusión ambiental y miniatura (posproceso.js).
// Etapa 7.c: la sombra se recalcula solo a pedido (pedidos.js) y el dibujo sigue el ritmo de ritmo.js.
import * as THREE from 'three';
import gsap from 'gsap';
import { CAPA_HISTORICA } from '../coberturas/historia.js';
import { CAPA_TAPE } from '../ui/tape.js';
import { CAPA_SESION } from '../ui/sesion.js';
import { CAPA_TAREA } from '../ui/tarea.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { obtener, suscribir } from '../estado.js';
import { crearPosproceso } from './posproceso.js';
import { crearViento } from './viento.js';
import { crearRitmo } from './ritmo.js';
import { pedirSombra, pedirCuadro, tomarPedidos } from './pedidos.js';

const COLOR_FONDO = 0xe8e4dc;
const RELACION_PIXELES_MAX = 1.5;
// Con la interfaz visible, el centro de la vista se corre a la izquierda para quedar
// entre la botonera y la ficha (medidas de src/ui/interfaz.css, en rem).
const DESPLAZAMIENTO_REM = 8;
// Con el panel de condiciones abierto (capa «teoria_cambio», 19 rem a la izquierda en lugar de la botonera; src/ui/condiciones.css),
// el centro queda entre el panel y la ficha.
const DESPLAZAMIENTO_PANEL_REM = 2.5;
const CAPA_PANEL = 'teoria_cambio';
const DURACION_CORRIMIENTO = 0.8; // s
// Ángulo vertical de la cámara en 16:9. En una pantalla más alta (16:10 del MacBook Air, etapa 13) el ángulo crece
// para conservar el ancho visible de 16:9: la maqueta y sus rótulos quedan entre los paneles, como en 16:9.
const ANGULO_VERTICAL = 35;
const PROPORCION_REFERENCIA = 16 / 9;
function anguloVertical(aspecto) {
  if (aspecto >= PROPORCION_REFERENCIA) return ANGULO_VERTICAL;
  const t = Math.tan(THREE.MathUtils.degToRad(ANGULO_VERTICAL / 2)) * (PROPORCION_REFERENCIA / aspecto);
  return THREE.MathUtils.radToDeg(2 * Math.atan(t));
}

// Vista general inicial: ángulos en grados respecto del centro de la maqueta.
// Desde el suroccidente: la ladera, orientada al occidente, mira a la cámara.
const VISTA_GENERAL = { distancia: 2500, azimut: -30, elevacion: 38 };
// Sombra suave: radio del filtro PCF en texeles del mapa e intensidad (la luz del cielo aclara la sombra).
const SOMBRA = { mapa: 2048, radio: 3, intensidad: 0.85 };

function posicionEsferica({ distancia, azimut, elevacion }) {
  const az = THREE.MathUtils.degToRad(azimut);
  const el = THREE.MathUtils.degToRad(elevacion);
  return new THREE.Vector3(
    distancia * Math.cos(el) * Math.sin(az),
    distancia * Math.sin(el),
    distancia * Math.cos(el) * Math.cos(az),
  );
}

function crearLuces() {
  const grupo = new THREE.Group();
  grupo.name = 'luces';
  // Luz cenital suave: cielo claro, algo frío, y rebote cálido de la mesa.
  grupo.add(new THREE.HemisphereLight(0xf6f8ff, 0xd3c8b6, 1.4));
  // Una sola sombra direccional, desde el noroccidente: la sombra cae hacia la cámara. Sol de tarde, algo cálido.
  const sol = new THREE.DirectionalLight(0xfff4e2, 2.05);
  sol.position.set(-700, 1800, -250);
  sol.castShadow = true;
  sol.shadow.mapSize.set(SOMBRA.mapa, SOMBRA.mapa);
  sol.shadow.radius = SOMBRA.radio;
  sol.shadow.intensity = SOMBRA.intensidad;
  const s = sol.shadow.camera;
  s.left = -1100;
  s.right = 1100;
  s.top = 1100;
  s.bottom = -1100;
  s.near = 100;
  s.far = 4000;
  sol.shadow.bias = -0.0005;
  grupo.add(sol, sol.target);
  return { grupo, sol };
}

/** opciones: { captura, viento, oclusion, miniatura, cps } (parámetros del hash, parametros.js). */
export function crearEscena(contenedor, opciones = {}) {
  const renderizador = new THREE.WebGLRenderer({ antialias: true });
  renderizador.setPixelRatio(Math.min(window.devicePixelRatio, RELACION_PIXELES_MAX));
  renderizador.setSize(contenedor.clientWidth, contenedor.clientHeight);
  renderizador.shadowMap.enabled = true;
  renderizador.shadowMap.type = THREE.PCFShadowMap;
  // Sombra fija: el sol no se mueve; el mapa se recalcula cuando un módulo lo pide (pedidos.js).
  renderizador.shadowMap.autoUpdate = false;
  // Cifras de todas las pasadas del cuadro (sombra, escena y posproceso): se ponen en cero al empezar cada cuadro.
  renderizador.info.autoReset = false;
  contenedor.appendChild(renderizador.domElement);

  const escena = new THREE.Scene();
  escena.background = new THREE.Color(COLOR_FONDO);
  // Superposición: trazos de las capas (conectores, EEP, resaltado) dibujados después del posproceso, sin
  // oclusión ni desenfoque y sobre la escena (sin prueba de profundidad).
  const superposicion = new THREE.Scene();
  superposicion.name = 'superposicion';
  const luces = crearLuces();
  escena.add(luces.grupo);

  const aspecto = contenedor.clientWidth / contenedor.clientHeight;
  const camara = new THREE.PerspectiveCamera(anguloVertical(aspecto), aspecto, 10, 20000);
  camara.position.copy(posicionEsferica(VISTA_GENERAL));
  camara.lookAt(0, 0, 0);
  const posproceso = crearPosproceso(renderizador, escena, camara, opciones);
  const viento = crearViento(opciones);
  const ritmo = crearRitmo(camara, { reposo: opciones.cps, vientoActivo: viento.activo });

  // Modo libre: órbita y zoom sin pasar bajo la mesa. Sin arrastre lateral: el objetivo se mueve con
  // el doble clic y el teclado (src/navegacion/libre.js), que también limita la cámara. Inactivos en el recorrido.
  const controles = new OrbitControls(camara, renderizador.domElement);
  controles.enableDamping = true;
  controles.dampingFactor = 0.08;
  controles.enablePan = false;
  controles.minDistance = 40;
  controles.maxDistance = 5000;
  controles.maxPolarAngle = THREE.MathUtils.degToRad(84);
  controles.target.set(0, 0, 0);
  controles.enabled = false;

  // Corrimiento de la vista en rem. Al abrir o cerrar el panel de condiciones o la ficha de una lente (etapa 11.a), ambos
  // a la izquierda (también la ficha del año de la capa histórica y el panel de TAPE, etapa 11.c, y la ficha de sesión y la
  // tarea, etapa 12), cambia de forma gradual (sin #captura=1); al ocultar la interfaz (tecla H) y al cambiar el tamaño de la ventana, de inmediato.
  const corrimiento = { rem: null };
  let ajuste = null;
  function aplicarDesplazamiento() {
    const ancho = contenedor.clientWidth;
    const alto = contenedor.clientHeight;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const dx = obtener().interfaz ? Math.round(corrimiento.rem * rem) : 0;
    if (dx) camara.setViewOffset(ancho, alto, dx, 0, ancho, alto);
    else camara.clearViewOffset();
  }
  function desplazar() {
    const e = obtener();
    const izquierda = e.lente || [CAPA_PANEL, CAPA_HISTORICA, CAPA_TAPE, CAPA_SESION, CAPA_TAREA].some((c) => e.capas.includes(c));
    const objetivo = izquierda ? DESPLAZAMIENTO_PANEL_REM : DESPLAZAMIENTO_REM;
    ajuste?.kill();
    ajuste = null;
    if (corrimiento.rem == null || opciones.captura || !obtener().interfaz) corrimiento.rem = objetivo;
    else if (corrimiento.rem !== objetivo) {
      ajuste = gsap.to(corrimiento, { rem: objetivo, duration: DURACION_CORRIMIENTO, ease: 'power2.inOut', onUpdate: aplicarDesplazamiento });
      return;
    }
    aplicarDesplazamiento();
  }

  function ajustarTamano() {
    const ancho = contenedor.clientWidth;
    const alto = contenedor.clientHeight;
    camara.aspect = ancho / alto;
    camara.fov = anguloVertical(camara.aspect);
    aplicarDesplazamiento();
    camara.updateProjectionMatrix();
    renderizador.setSize(ancho, alto);
    pedirCuadro();
  }
  window.addEventListener('resize', ajustarTamano);
  suscribir(['interfaz', 'capas', 'lente'], desplazar);
  desplazar();

  // Calidad (tecla V): relación de píxeles 1 por debajo de la alta; sin sombras en la liviana.
  const aplicarCalidad = ({ calidad }) => {
    luces.sol.castShadow = calidad !== 'liviana';
    const relacion = calidad === 'alta' ? Math.min(window.devicePixelRatio, RELACION_PIXELES_MAX) : 1;
    if (relacion !== renderizador.getPixelRatio()) renderizador.setPixelRatio(relacion);
    pedirSombra();
  };
  suscribir('calidad', aplicarCalidad);
  if (obtener().calidad !== 'alta') aplicarCalidad(obtener());

  let avisarPrimerCuadro;
  const primerCuadro = new Promise((resolver) => {
    avisarPrimerCuadro = resolver;
  });

  // Funciones por cuadro (dt en segundos), después de los controles y antes del dibujo.
  // Una que falla se registra una vez y sale de la lista.
  const porCuadro = [];
  let ultimo = null;
  function cadaCuadro() {
    const ahora = performance.now();
    const dt = ultimo == null ? 0 : (ahora - ultimo) / 1000;
    ultimo = ahora;
    for (const fn of [...porCuadro]) {
      try {
        fn(dt);
      } catch (error) {
        console.error('Función por cuadro:', error);
        porCuadro.splice(porCuadro.indexOf(fn), 1);
      }
    }
  }

  // Un cuadro del navegador: controles y funciones por cuadro siempre; el dibujo, solo si toca (ritmo.js) o si es
  // forzado (verificación).
  let marca = null;
  let dibujados = 0;
  // Costo del cuadro (medición de la etapa 13): con la clave «medicion» en 'costo', la lectura de un píxel tras dibujar
  // espera a la tarjeta gráfica; el tiempo hasta ahí mide el margen aunque la pantalla limite los cuadros.
  let costo = null;
  const pixel = new Uint8Array(4);
  function cuadro(forzado) {
    const ahora = performance.now();
    if (controles.enabled) controles.update();
    cadaCuadro();
    const toca = ritmo.toca(ahora);
    if (!forzado && !toca) return;
    viento.avanzar(marca == null ? 0 : (ahora - marca) / 1000);
    marca = ahora;
    if (tomarPedidos().sombra) renderizador.shadowMap.needsUpdate = true;
    dibujados += 1;
    renderizador.info.reset();
    posproceso.dibujar();
    if (superposicion.children.some((o) => o.visible)) {
      renderizador.autoClear = false;
      renderizador.setRenderTarget(null);
      renderizador.render(superposicion, camara);
      renderizador.autoClear = true;
    }
    if (obtener().medicion === 'costo') {
      const gl = renderizador.getContext();
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      costo = performance.now() - ahora;
    }
    if (avisarPrimerCuadro) {
      avisarPrimerCuadro();
      avisarPrimerCuadro = null;
    }
  }

  // Coloca la cámara en una posición mirando a un objetivo.
  function colocar(posicion, objetivo) {
    camara.position.copy(posicion);
    controles.target.copy(objetivo);
    camara.lookAt(objetivo);
  }

  // Coloca la cámara al instante respecto de un punto (ángulos en grados). Uso de la verificación.
  function mirar(objetivo, vista = VISTA_GENERAL) {
    const destino = objetivo ?? new THREE.Vector3();
    colocar(destino.clone().add(posicionEsferica({ ...VISTA_GENERAL, ...vista })), destino);
  }

  return {
    escena,
    camara,
    renderizador,
    controles,
    colocar,
    mirar,
    agregar: (objeto) => escena.add(objeto),
    superponer: (objeto) => superposicion.add(objeto),
    alCuadro: (fn) => porCuadro.push(fn),
    iniciar: () => renderizador.setAnimationLoop(() => cuadro(false)),
    // Verificación: sin ciclo de dibujo el navegador responde de inmediato; un cuadro antes de cada captura.
    pausar: () => renderizador.setAnimationLoop(null),
    dibujar: () => cuadro(true),
    primerCuadro: () => primerCuadro,
    // Cuadros dibujados desde el arranque (detección de calidad) y costo del último cuadro medido (ms).
    cuadros: () => dibujados,
    costo: () => costo,
    // Cifras de rendimiento para la verificación automática.
    estadisticas: () => ({
      llamadas: renderizador.info.render.calls,
      triangulos: renderizador.info.render.triangles,
      geometrias: renderizador.info.memory.geometries,
      texturas: renderizador.info.memory.textures,
      relacionPixeles: renderizador.getPixelRatio(),
      cuadros: dibujados,
      ritmo: ritmo.datos(),
    }),
    // Luz y posproceso: efectos activos, sombra y viento.
    luz: () => ({
      ...posproceso.datos(),
      sombra: { activa: luces.sol.castShadow, radio: luces.sol.shadow.radius, intensidad: luces.sol.shadow.intensity, mapa: luces.sol.shadow.mapSize.x },
      viento: viento.datos(),
    }),
    fijarViento: (t) => viento.fijar(t),
  };
}
