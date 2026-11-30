// Pantalla del MacBook Air (etapa 13.a): ventana de 1440×900 (16:10), los estados del recorrido y P19 con el diagrama en
// S3. Paneles sin cruces ni recortes y dentro de la ventana; rótulos fuera de los paneles y de los bordes; textos con
// contraste AA sobre su panel y su tamaño en un receptor a 720p según lo que se comparta: una pestaña de proporción 16:9
// (1440×810 llega a 1280×720) o la pantalla completa 16:10 (1440×900 llega a 1152×720). Cuatro capturas simuladas del
// receptor: la ventana reducida a 1152×720 y comprimida en JPEG de baja calidad dentro del navegador.
import path from 'node:path';
import { writeFile } from 'node:fs/promises';
import { irPorHash, pausarDibujo, dibujarCuadro } from './revisar-paradas.mjs';
import { leerTextos } from './revisar-luz.mjs';

export const VENTANA_MAC = { width: 1440, height: 900 };
const RECEPTOR = { ancho: 1280, alto: 720 };
// Reducción al receptor: pestaña 16:9 del mismo ancho y pantalla completa 16:10.
export const FACTOR = {
  pestana: Math.min(RECEPTOR.ancho / VENTANA_MAC.width, RECEPTOR.alto / ((VENTANA_MAC.width * 9) / 16)),
  pantalla: Math.min(RECEPTOR.ancho / VENTANA_MAC.width, RECEPTOR.alto / VENTANA_MAC.height),
};
export const LETRA_RECEPTOR = 16; // PLAN, sección 4: 24 px a 1920×1080 equivalen a 16 px a 720p
const CONTRASTE_MINIMO = 4.5;
const EXCEPCIONES = ['ficha-borrador']; // marca temporal de estado, como en revisar-luz.mjs
const TODAS = 'C1,C2,C3,C4,C5,C6,C7,C8,C9,C10';
const CAPTURAS = [['P01', 0], ['P06', 0], ['P19', 0, true], ['P23', 0]]; // el tercer valor abre el diagrama en S3
const CALIDAD_SIMULADA = 0.35;

// Geometría de los paneles y rótulos visibles. El diagrama es una superposición opaca: lo que queda debajo no cuenta.
function leerDisposicion() {
  const caja = (x) => x.getBoundingClientRect();
  const cruzan = (a, b) => a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1;
  const visibles = (sel) => [...document.querySelectorAll(sel)].filter((x) => !x.hidden && x.offsetParent !== null && caja(x).width > 0);
  const nombre = (x) => x.className.split(' ').slice(0, 2).join('.');
  const diagrama = visibles('.diagrama')[0];
  const tapado = (x) => diagrama && cruzan(caja(x), caja(diagrama));
  const paneles = visibles('.ficha, .momentos, .botonera, .lente, .condiciones, .pregunta, .columna-derecha > *').filter((x) => !tapado(x));
  const cruces = [];
  paneles.forEach((a, i) => paneles.slice(i + 1).forEach((b) => cruzan(caja(a), caja(b)) && cruces.push(`${nombre(a)} × ${nombre(b)}`)));
  const fuera = (r) => r.left < 0 || r.top < 0 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5;
  const rotulos = visibles('.rotulos-flujos > *, .rotulos-finca > *').filter((x) => !tapado(x));
  return {
    paneles: paneles.length,
    cruces,
    recortes: [...paneles, ...(diagrama ? [diagrama] : [])].filter((x) => x.scrollHeight - x.clientHeight > 1).map(nombre),
    panelesFuera: paneles.filter((x) => fuera(caja(x))).map(nombre),
    rotulos: rotulos.length,
    rotulosSobre: rotulos.filter((r) => paneles.some((p) => cruzan(caja(r), caja(p)))).map((r) => r.textContent.trim().slice(0, 40)),
    rotulosFuera: rotulos.filter((r) => fuera(caja(r))).map((r) => r.textContent.trim().slice(0, 40)),
    escenario: window.escenario.estado().escenario,
  };
}

async function abrirDiagrama(pagina) {
  await pagina.evaluate((c) => {
    location.hash = `p=P19&captura=1&c=${c}&diagrama=1`;
  }, TODAS);
  await pagina.waitForFunction(() => {
    const d = document.querySelector('.diagrama');
    return d && !d.hidden && window.escenario.estado().escenario === 'S3' && !document.documentElement.dataset.transicion;
  }, null, { timeout: 15000 });
}

// Captura de la ventana reducida al receptor de pantalla completa (1152×720) y comprimida en JPEG.
async function capturaReceptor(pagina, archivo) {
  const png = (await pagina.screenshot()).toString('base64');
  const jpeg = await pagina.evaluate(
    async ({ png, ancho, alto, calidad }) => {
      const imagen = new Image();
      imagen.src = `data:image/png;base64,${png}`;
      await imagen.decode();
      const lienzo = Object.assign(document.createElement('canvas'), { width: ancho, height: alto });
      const ctx = lienzo.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(imagen, 0, 0, ancho, alto);
      return lienzo.toDataURL('image/jpeg', calidad).split(',')[1];
    },
    { png, ancho: Math.round(VENTANA_MAC.width * FACTOR.pantalla), alto: Math.round(VENTANA_MAC.height * FACTOR.pantalla), calidad: CALIDAD_SIMULADA },
  );
  await writeFile(archivo, Buffer.from(jpeg, 'base64'));
}

async function leerEstado(pagina, etiqueta) {
  await dibujarCuadro(pagina);
  await dibujarCuadro(pagina);
  const disposicion = await pagina.evaluate(leerDisposicion);
  const { filas } = await pagina.evaluate(leerTextos, EXCEPCIONES);
  const normales = filas.filter((x) => !x.excepcion);
  return {
    estado: etiqueta,
    ...disposicion,
    textos: normales.length,
    letra: normales.length ? Math.min(...normales.map((x) => x.letra)) : null,
    contraste: normales.length ? Math.min(...normales.map((x) => x.contraste)) : null,
    sinFondo: normales.filter((x) => !x.conFondo).map((x) => x.texto),
    excepciones: [...new Set(filas.filter((x) => x.excepcion).map((x) => `«${x.texto}» ${x.letra.toFixed(1)} px`))],
  };
}

// Página de 1440×900 abierta en #p=P01&captura=1.
export async function revisarReceptor(pagina, { paradas, dirCapturas }) {
  await pausarDibujo(pagina);
  const filas = [];
  const capturas = [];
  for (const p of paradas) {
    for (let k = 0; k < Math.max(1, p.pasos?.length ?? 0); k++) {
      await irPorHash(pagina, p.id, k);
      filas.push(await leerEstado(pagina, `${p.id}${p.pasos?.length ? ` paso ${k}` : ''}`));
      const c = CAPTURAS.find(([id, paso, diagrama]) => id === p.id && paso === k && !diagrama);
      if (c) {
        const archivo = `receptor-${p.id}.jpg`;
        await capturaReceptor(pagina, path.join(dirCapturas, archivo));
        capturas.push(archivo);
      }
    }
  }
  await abrirDiagrama(pagina);
  filas.push(await leerEstado(pagina, 'P19 con el diagrama en S3'));
  await capturaReceptor(pagina, path.join(dirCapturas, 'receptor-P19-diagrama.jpg'));
  capturas.push('receptor-P19-diagrama.jpg');
  await pausarDibujo(pagina, false);
  const letra = Math.min(...filas.map((f) => f.letra).filter((x) => x != null));
  return {
    filas,
    capturas,
    letra,
    contraste: Math.min(...filas.map((f) => f.contraste).filter((x) => x != null)),
    receptor: { pestana: letra * FACTOR.pestana, pantalla: letra * FACTOR.pantalla },
    rem: await pagina.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize)),
  };
}

const con = (filas, campo) => filas.filter((f) => f[campo].length);

export function fallasReceptor(r) {
  if (!r) return ['Pantalla de 1440×900: sin resultados'];
  const f = [];
  const lista = (filas) => filas.map((x) => x.estado).join(', ');
  for (const [campo, texto] of [['cruces', 'paneles cruzados'], ['recortes', 'paneles recortados'], ['panelesFuera', 'paneles fuera de la ventana'], ['rotulosSobre', 'rótulos sobre paneles'], ['rotulosFuera', 'rótulos fuera de la ventana'], ['sinFondo', 'textos sin fondo propio']]) {
    if (con(r.filas, campo).length) f.push(`Pantalla de 1440×900: ${texto} en ${lista(con(r.filas, campo))}`);
  }
  if (r.contraste < CONTRASTE_MINIMO) f.push(`Pantalla de 1440×900: contraste mínimo ${r.contraste} (mínimo ${CONTRASTE_MINIMO})`);
  if (r.receptor.pestana < LETRA_RECEPTOR - 0.01) f.push(`Pantalla de 1440×900: letra de ${r.receptor.pestana.toFixed(1)} px en el receptor con la pestaña 16:9 (mínimo ${LETRA_RECEPTOR})`);
  return f;
}

const numero = (x, d = 1) => x.toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });

export function lineasReceptor(r) {
  if (!r) return ['- Pantalla de 1440×900: sin resultados'];
  const textos = r.filas.reduce((s, x) => s + x.textos, 0);
  const rotulos = r.filas.reduce((s, x) => s + x.rotulos, 0);
  const excepciones = [...new Set(r.filas.flatMap((x) => x.excepciones))];
  const problemas = r.filas.filter((x) => x.cruces.length || x.recortes.length || x.panelesFuera.length || x.rotulosSobre.length || x.rotulosFuera.length);
  return [
    `- Estados a 1440×900 (16:10, encuadre horizontal de 16:9): ${r.filas.length} (con P19 y el diagrama en S3); con cruces, recortes o rótulos sobre paneles o fuera: ${problemas.length ? problemas.map((x) => x.estado).join(', ') : 'ninguno'}`,
    `- Rótulos revisados: ${rotulos}; sobre paneles ${con(r.filas, 'rotulosSobre').length}; fuera de la ventana ${con(r.filas, 'rotulosFuera').length}`,
    `- Textos revisados: ${textos}; letra mínima ${numero(r.letra)} px (1 rem = ${numero(r.rem)} px); contraste mínimo ${numero(r.contraste, 2)} (mínimo ${CONTRASTE_MINIMO}); sin fondo propio ${con(r.filas, 'sinFondo').length}`,
    `- Letra mínima en un receptor a 720p: ${numero(r.receptor.pestana)} px si se comparte una pestaña 16:9 (factor ${numero(FACTOR.pestana, 3)}); ${numero(r.receptor.pantalla)} px si se comparte la pantalla completa 16:10 (factor ${numero(FACTOR.pantalla, 3)}); referencia ${LETRA_RECEPTOR} px`,
    `- Excepciones (marca de borrador): ${excepciones.join(', ') || 'ninguna'}`,
    `- Capturas simuladas del receptor (1152×720, JPEG ${CALIDAD_SIMULADA}): ${r.capturas.map((c) => `\`capturas/${c}\``).join(', ')}`,
  ];
}
