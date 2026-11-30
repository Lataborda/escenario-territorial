// Recorrido de paradas, transiciones con vuelo, legibilidad a 1280×720, pantalla del MacBook Air (1440×900) y
// herramientas de la prueba guiada (medición y recorrido automático), cada uno en su propia carga. La llama
// scripts/verificar.mjs; sus fallas y su sección del informe están al final.
import { revisarPagina } from './revisar-pagina.mjs';
import { revisarRecorrido } from './revisar-paradas.mjs';
import { revisarLibre } from './revisar-libre.mjs';
import { revisarTransiciones, revisarLegibilidad, VENTANA_PEQUENA } from './revisar-legibilidad.mjs';
import { revisarReceptor, fallasReceptor, lineasReceptor, VENTANA_MAC } from './revisar-receptor.mjs';
import { revisarVideoconferencia, fallasVideoconferencia, lineasVideoconferencia } from './revisar-videoconferencia.mjs';

export async function revisarNavegacion(navegador, url, origen, contenido, { avisar, dirCapturas }) {
  const datos = contenido.datos;
  const paradas = datos.paradas.paradas;
  const entidades = new Set(datos.territorio.entidades.map((e) => e.id));
  const abierta = { id: 'P14', paso: 2 };
  avisar('Recorriendo las paradas ...');
  const recorrido = await revisarPagina(navegador, `${url}#p=${paradas[0].id}&captura=1`, {
    origen,
    extra: async (pagina) => {
      const r = await revisarRecorrido(pagina, { paradas, momentos: datos.paradas.momentos, entidades, dirCapturas });
      r.modoLibre = await revisarLibre(pagina, { dirCapturas });
      return r;
    },
  });
  avisar('Midiendo transiciones ...');
  // Último paso de P05: la flecha lleva a la parada siguiente (vuelo de P05 a P06).
  const transiciones = await revisarPagina(navegador, `${url}#p=P05&paso=2`, { origen, extra: revisarTransiciones });
  avisar('Revisando fichas a 1280×720 ...');
  const legibilidad = await revisarPagina(navegador, `${url}#p=${abierta.id}&paso=${abierta.paso}&captura=1`, {
    origen,
    ventana: VENTANA_PEQUENA,
    extra: (pagina) => revisarLegibilidad(pagina, { paradas, dirCapturas, abierta }),
  });
  avisar('Revisando la pantalla del MacBook Air (1440×900) y el receptor a 720p ...');
  const receptor = await revisarPagina(navegador, `${url}#p=${paradas[0].id}&captura=1`, {
    origen,
    ventana: VENTANA_MAC,
    extra: (pagina) => revisarReceptor(pagina, { paradas, dirCapturas }),
  });
  avisar('Revisando la medición y el recorrido automático ...');
  const herramientas = await revisarVideoconferencia(navegador, url, { origen });
  return {
    vistas: { recorrido, transiciones, legibilidad, receptor, ...herramientas.vistas },
    recorrido: recorrido.extra,
    transiciones: transiciones.extra,
    legibilidad: legibilidad.extra,
    receptor: receptor.extra,
    herramientas,
  };
}

export const fallasPantalla = (r) => [...fallasReceptor(r.receptor), ...fallasVideoconferencia(r.herramientas)];

export function seccionPantalla(r) {
  return [
    '## Pantalla del MacBook Air y videoconferencia (etapa 13.a)',
    '',
    ...lineasReceptor(r.receptor),
    ...lineasVideoconferencia(r.herramientas),
    '- Los cuadros por segundo compartiendo pantalla se miden en el equipo de la prueba con `#medicion=3` (`verificacion/prueba-videoconferencia.md`).',
    '',
  ];
}
