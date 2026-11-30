// Alertas del cronómetro por momento (etapa 12), solo en la vista del presentador: tiempo que queda en el momento,
// aviso antes de la meta, meta cumplida y exceso sobre la tolerancia; con retraso acumulado, las paradas saltables
// que quedan por delante. Solo informan: nunca cambian parada, escala ni cámara.
import { obtener } from '../estado.js';
import { PARADAS, buscarParada, numeroDe } from '../navegacion/recorrido.js';
import { formatearTiempo } from './cronometro.js';

const MINUTO = 60000;
const minutos = (x) => `${String(x).replace('.', ',')} min`;

/** Saltables posteriores a la parada dada (o todas, sin parada), en el orden del recorrido. */
export function saltablesPorDelante(parada, paradas = PARADAS) {
  const i = parada ? numeroDe(parada) : 0;
  return paradas.slice(i).filter((p) => p.saltable);
}

/**
 * Alerta del momento actual a partir de la lectura del cronómetro: { nivel, texto, saltables } o null sin iniciar.
 * nivel: «normal» (quedan más del aviso previo), «aviso» (menos del aviso previo), «meta» (meta cumplida, dentro de la
 * tolerancia) o «excedido».
 */
export function alertaDelMomento(l, { momentos, tolerancia = 1, previo = 0.5, parada = null, paradas = PARADAS }) {
  if (!l?.iniciado || !l.momento) return null;
  const k = momentos.findIndex((m) => m.id === l.momento);
  const f = l.filas.find((x) => x.id === l.momento);
  if (k < 0 || !f) return null;
  const proximo = momentos[k + 1]?.id;
  const quedan = f.meta - f.real;
  let nivel;
  let texto;
  if (quedan > previo * MINUTO) {
    nivel = 'normal';
    texto = `${f.id} · quedan ${formatearTiempo(quedan)}`;
  } else if (quedan > 0) {
    nivel = 'aviso';
    texto = `${f.id} · queda ${formatearTiempo(quedan)}: ${proximo ? `preparar el paso a ${proximo}` : 'preparar el cierre'}`;
  } else if (-quedan <= tolerancia * MINUTO) {
    nivel = 'meta';
    texto = `${f.id} · meta cumplida (${formatearTiempo(-quedan, { signo: true })})${proximo ? `: pasar a ${proximo}` : ''}`;
  } else {
    nivel = 'excedido';
    texto = `${f.id} · excedido en ${formatearTiempo(-quedan, { signo: true })}`;
  }
  const saltables = l.retraso ? saltablesPorDelante(parada, paradas) : [];
  return { nivel, texto, saltables };
}

export function crearAlertas(contenedor, { momentos, tolerancia, previo }) {
  const linea = document.createElement('div');
  linea.className = 'crono-alerta-texto';
  const saltables = document.createElement('div');
  saltables.className = 'crono-alerta-saltables';
  contenedor.append(linea, saltables);
  contenedor.hidden = true;

  function pintar(l) {
    const { parada } = obtener();
    const a = alertaDelMomento(l, { momentos, tolerancia, previo, parada: buscarParada(parada)?.id ?? null });
    contenedor.hidden = !a;
    contenedor.dataset.nivel = a?.nivel ?? '';
    if (!a) return;
    linea.textContent = a.texto;
    saltables.hidden = !l.retraso;
    saltables.textContent = a.saltables.length
      ? `Saltables por delante: ${a.saltables.map((p) => `${p.id} (${minutos(p.minutos)})`).join(' · ')}`
      : 'Sin saltables por delante';
  }
  return { pintar };
}
