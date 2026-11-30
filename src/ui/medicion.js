// Recorrido de medición (#medicion=S, etapa 13): recorre los estados con sus vuelos (src/navegacion/automatico.js) y en
// cada uno mide el vuelo, S segundos en reposo y el costo del cuadro (src/escena/medida.js); si el reposo queda bajo el
// umbral de la prueba, mide también las calidades inferiores y vuelve a la inicial. Al terminar (o con Esc) muestra el
// resumen y la tabla, con el informe en Markdown para copiar o descargar (archivo local, sin red). Herramienta para el
// equipo de la prueba compartiendo pantalla; fuera de la interfaz, como el medidor (tecla R).
import './medicion.css';
import { obtener, cambiar } from '../estado.js';
import { estadosDelRecorrido, crearRecorridoAutomatico, crearRecorridoVideo, esperar } from '../navegacion/automatico.js';
import { muestrear, medirMientras, medirCosto, memoria } from '../escena/medida.js';
import { NIVELES, NOMBRE_CALIDAD } from '../calidad.js';

export const MEDICION = { umbral: 45, asentarMs: 1000, receptor: { ancho: 1280, alto: 720 }, letraReceptor: 16 };

const numero = (x, d = 1) => (x == null ? '' : x.toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d }));
const nombre = (f) => `${f.parada}${f.paso || f.conPasos ? ` paso ${f.paso}` : ''}`;
const mediana = (v) => {
  const o = v.filter((x) => x != null).sort((a, b) => a - b);
  return o.length ? o[Math.floor((o.length - 1) / 2)] : null;
};
const minimoDe = (filas, valor) =>
  filas.reduce((m, f) => (valor(f) != null && (m == null || valor(f) < valor(m)) ? f : m), null);

function renderizadorWebgl(renderizador) {
  const gl = renderizador.getContext();
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
}

// Equipo y ventana: la letra de 1 rem llega al receptor reducida según lo que se comparte (pestaña o pantalla completa).
function leerEquipo(escena) {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const { ancho, alto } = MEDICION.receptor;
  const enReceptor = (w, h) => rem * Math.min(ancho / w, alto / h, 1);
  return {
    navegador: navigator.userAgent,
    webgl: renderizadorWebgl(escena.renderizador),
    ventana: `${innerWidth}×${innerHeight}`,
    pantalla: `${screen.width}×${screen.height}`,
    densidad: window.devicePixelRatio,
    relacionPixeles: escena.estadisticas().relacionPixeles,
    rem,
    letraPestana: enReceptor(innerWidth, innerHeight),
    letraPantalla: enReceptor(screen.width, screen.height),
  };
}

function resumir(filas, inicial, equipo, memorias) {
  const reposo = (f) => f[inicial]?.cps ?? null;
  const vuelo = (f) => f.vuelo?.cps ?? null;
  const costo = (f) => f[inicial]?.costo.media ?? null;
  const bajo = filas.filter((f) => reposo(f) != null && reposo(f) < MEDICION.umbral);
  const vuelosBajos = filas.filter((f) => vuelo(f) != null && vuelo(f) < MEDICION.umbral);
  const minReposo = minimoDe(filas, reposo);
  const minVuelo = minimoDe(filas, vuelo);
  const maxCosto = minimoDe(filas, (f) => (costo(f) == null ? null : -costo(f)));
  const final = filas.at(-1)?.[inicial];
  return {
    equipo,
    inicial,
    estados: filas.length,
    reposo: { minimo: minReposo && reposo(minReposo), donde: minReposo && nombre(minReposo), mediana: mediana(filas.map(reposo)) },
    vuelo: { minimo: minVuelo && vuelo(minVuelo), donde: minVuelo && nombre(minVuelo), mediana: mediana(filas.map(vuelo)) },
    costo: { maximo: maxCosto && costo(maxCosto), donde: maxCosto && nombre(maxCosto), mediana: mediana(filas.map(costo)) },
    bajo: bajo.map(nombre),
    vuelosBajos: vuelosBajos.map(nombre),
    criterio: filas.length > 0 && !bajo.length && !vuelosBajos.length,
    memoria: memorias,
    geometrias: final?.geometrias ?? null,
    texturas: final?.texturas ?? null,
  };
}

function lineasResumen(r, motivo) {
  const e = r.equipo;
  const inferiores = NIVELES.slice(NIVELES.indexOf(r.inicial) + 1);
  return [
    `Estados medidos: ${r.estados}${motivo === 'terminado' ? '' : ` (${MOTIVO[motivo] ?? motivo})`}; ${NOMBRE_CALIDAD[r.inicial].toLowerCase()} al empezar; umbral de la prueba ${MEDICION.umbral} cuadros/s`,
    `Criterio de ${MEDICION.umbral} cuadros/s: ${r.criterio ? 'cumplido en reposo y en vuelo' : `no cumplido (${r.bajo.length} estados en reposo y ${r.vuelosBajos.length} vuelos bajo el umbral)`}`,
    `Reposo: mínimo ${numero(r.reposo.minimo)} cuadros/s (${r.reposo.donde ?? 'sin datos'}), mediana ${numero(r.reposo.mediana)}`,
    `Vuelo: mínimo ${numero(r.vuelo.minimo)} cuadros/s (${r.vuelo.donde ?? 'sin vuelos'}), mediana ${numero(r.vuelo.mediana)}`,
    `Costo del cuadro: máximo ${numero(r.costo.maximo)} ms (${r.costo.donde ?? 'sin datos'}), mediana ${numero(r.costo.mediana)} ms`,
    r.bajo.length ? `Bajo el umbral en reposo (remedidos en ${inferiores.join(' y ')}): ${r.bajo.join(', ')}` : null,
    `Memoria de JavaScript: ${r.memoria.inicio == null ? 'no disponible (solo Chrome)' : `${numero(r.memoria.inicio)} MB al empezar y ${numero(r.memoria.fin)} MB al terminar`}; geometrías ${r.geometrias ?? ''}, texturas ${r.texturas ?? ''}`,
    `Ventana ${e.ventana} (pantalla ${e.pantalla}), densidad ×${numero(e.densidad, 2)}, dibujo ×${numero(e.relacionPixeles, 2)}; WebGL: ${e.webgl}`,
    `Letra de 1 rem: ${numero(e.rem)} px; en un receptor a 720p, ${numero(e.letraPestana)} px si se comparte la pestaña y ${numero(e.letraPantalla)} px si se comparte la pantalla completa (referencia ${MEDICION.letraReceptor} px)`,
  ].filter(Boolean);
}

const MOTIVO = { detenido: 'medición detenida con Esc', error: 'medición interrumpida por un error' };

const COLUMNAS = ['Estado', 'Vuelo (cuadros/s)', 'Reposo (cuadros/s)', 'Peor cuadro (ms)', 'Costo (ms)', 'Llamadas', 'Triángulos (M)', 'Reposo en media', 'Reposo en liviana'];

function celdas(f, inicial) {
  const m = f[inicial];
  return [
    nombre(f),
    numero(f.vuelo?.cps),
    numero(m?.cps),
    numero(m?.peor),
    numero(m?.costo.media),
    String(m?.llamadas ?? ''),
    numero(m ? m.triangulos / 1e6 : null, 2),
    inicial === 'alta' ? numero(f.media?.cps) : '',
    inicial !== 'liviana' ? numero(f.liviana?.cps) : '',
  ];
}

function markdown(r, filas, motivo, fecha) {
  return [
    `# Medición del rendimiento · ${fecha.toLocaleString('es-CO')}`,
    '',
    ...lineasResumen(r, motivo).map((l) => `- ${l}`),
    `- Navegador: ${r.equipo.navegador}`,
    '',
    `| ${COLUMNAS.join(' | ')} |`,
    `|${COLUMNAS.map(() => '---').join('|')}|`,
    ...filas.map((f) => `| ${celdas(f, r.inicial).join(' | ')} |`),
    '',
  ].join('\n');
}

const nombreArchivo = (fecha) => {
  const p = (x) => String(x).padStart(2, '0');
  return `medicion-${fecha.getFullYear()}-${p(fecha.getMonth() + 1)}-${p(fecha.getDate())}-${p(fecha.getHours())}${p(fecha.getMinutes())}.md`;
};

function boton(texto, accion) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'medicion-boton';
  b.textContent = texto;
  b.addEventListener('click', accion);
  return b;
}

// Panel final: resumen, tabla y botones.
function mostrarPanel(caja, { r, filas, motivo, texto, fecha }) {
  caja.replaceChildren();
  caja.className = 'medicion';
  const titulo = document.createElement('h2');
  titulo.className = 'medicion-titulo';
  titulo.textContent = 'Medición del rendimiento';
  const lista = document.createElement('ul');
  lista.className = 'medicion-resumen';
  for (const l of lineasResumen(r, motivo)) lista.append(Object.assign(document.createElement('li'), { textContent: l }));
  const tabla = document.createElement('table');
  const cabeza = tabla.createTHead().insertRow();
  for (const c of COLUMNAS) cabeza.append(Object.assign(document.createElement('th'), { textContent: c }));
  const cuerpo = tabla.createTBody();
  for (const f of filas) {
    const fila = cuerpo.insertRow();
    if (f[r.inicial]?.cps < MEDICION.umbral || f.vuelo?.cps < MEDICION.umbral) fila.className = 'bajo';
    for (const c of celdas(f, r.inicial)) fila.insertCell().textContent = c;
  }
  const marco = Object.assign(document.createElement('div'), { className: 'medicion-tabla' });
  marco.append(tabla);
  const copiar = boton('Copiar informe', () => {
    navigator.clipboard
      .writeText(texto)
      .then(() => (copiar.textContent = 'Informe copiado'))
      .catch(() => (copiar.textContent = 'No se pudo copiar; usar Descargar'));
  });
  const descargar = boton('Descargar informe', () => {
    const url = URL.createObjectURL(new Blob([texto], { type: 'text/markdown;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: nombreArchivo(fecha) });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  const cerrar = boton('Cerrar', () => (caja.hidden = true));
  const botones = Object.assign(document.createElement('div'), { className: 'medicion-botones' });
  botones.append(copiar, descargar, cerrar);
  caja.append(titulo, lista, marco, botones);
  caja.hidden = false;
}

/** escena: la de src/escena/escena.js; segundos: muestra en reposo por estado; paradas: lista o null (todas). */
export function crearMedicion(caja, { escena, segundos, paradas }) {
  const filas = [];
  const d = { estado: 'en curso', filas, resumen: null, markdown: null, archivo: null };
  const inicial = obtener().calidad;
  const memorias = { inicio: memoria(), fin: null };
  const estados = estadosDelRecorrido(paradas);
  const conPasos = new Set(estados.filter((e) => e.paso > 0).map((e) => e.parada));
  caja.className = 'medicion-progreso';
  caja.hidden = false;
  cambiar({ medicion: 'cuadros' });

  async function reposo() {
    await esperar(MEDICION.asentarMs);
    const r = await muestrear(escena, { ms: segundos * 1000 });
    const costo = await medirCosto(escena, {});
    const e = escena.estadisticas();
    return { ...r, costo, llamadas: e.llamadas, triangulos: e.triangulos, geometrias: e.geometrias, texturas: e.texturas };
  }

  const recorrido = crearRecorridoAutomatico(estados, {
    enEstado: async (estado, i, irAl) => {
      caja.textContent = `Midiendo ${estado.parada}${estado.paso ? ` paso ${estado.paso}` : ''} (${i + 1} de ${estados.length}) · Esc detiene`;
      const vuelo = await medirMientras(escena, irAl);
      const fila = { ...estado, conPasos: conPasos.has(estado.parada), vuelo: vuelo.valor ? vuelo : null };
      fila[inicial] = await reposo();
      if (fila[inicial].cps < MEDICION.umbral) {
        for (const nivel of NIVELES.slice(NIVELES.indexOf(inicial) + 1)) {
          cambiar({ calidad: nivel });
          fila[nivel] = await reposo();
        }
        cambiar({ calidad: inicial });
      }
      fila.memoria = memoria();
      filas.push(fila);
    },
    alTerminar: (motivo) => {
      cambiar({ medicion: null });
      memorias.fin = memoria();
      const fecha = new Date();
      d.estado = motivo;
      d.resumen = resumir(filas, inicial, leerEquipo(escena), memorias);
      d.markdown = markdown(d.resumen, filas, motivo, fecha);
      d.archivo = nombreArchivo(fecha);
      console.info(d.markdown);
      mostrarPanel(caja, { r: d.resumen, filas, motivo, texto: d.markdown, fecha });
    },
  });
  return { datos: () => ({ ...d, recorrido: recorrido.datos() }) };
}

/** Arranca el recorrido de medición (#medicion=) o el del video (#recorrido=) si el hash lo pide; datos() para la verificación. */
export function iniciarAutomaticos(parametros, escena) {
  if (parametros.medicion) {
    const caja = document.createElement('div');
    document.body.append(caja);
    return crearMedicion(caja, { escena, segundos: parametros.medicion, paradas: parametros.paradas });
  }
  if (parametros.recorrido) return crearRecorridoVideo({ segundos: parametros.recorrido, paradas: parametros.paradas });
  return null;
}
