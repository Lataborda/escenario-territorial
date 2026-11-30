// Actividad desde el presentador (etapa 12): con el panel de condiciones abierto en la vista principal (P19 o tecla T),
// el presentador opera las condiciones sin tocar la vista compartida: preajustes, diagrama, un interruptor por
// condición y la siguiente condición de la secuencia sugerida (paradas.json, bloque «actividad» de P19). Cada botón
// envía una orden; el estado vuelve por el canal y repinta la sección. Nada se activa solo.
import './actividad.css';
import datos from '../../contenido/condiciones.json';
import contenido from '../../contenido/paradas.json';
import { obtener, suscribir } from '../estado.js';
import { motor, panelAbierto } from '../reglas/reglas.js';

// Secuencia sugerida, en su orden (no en el del contenido de las condiciones), sin identificadores desconocidos.
const ACTIVIDAD = contenido.paradas.find((p) => p.actividad)?.actividad;
export const SECUENCIA = (ACTIVIDAD?.secuencia ?? []).filter((id) => motor.condiciones.includes(id));
const NOMBRES = new Map(datos.condiciones.map((c) => [c.id, c.rotulo ?? c.nombre]));

/** Primera condición de la secuencia que no está activa, o null. */
export const siguienteDeSecuencia = (activas, secuencia = SECUENCIA) => secuencia.find((id) => !activas.includes(id)) ?? null;

const elemento = (etiqueta, clase, texto) => {
  const e = document.createElement(etiqueta);
  if (clase) e.className = clase;
  if (texto != null) e.textContent = texto;
  return e;
};

export function crearActividad(contenedor, ordenar) {
  contenedor.className = 'actividad';
  contenedor.hidden = true;
  const boton = (clase, texto, alPulsar) => {
    const b = elemento('button', `boton ${clase}`, texto);
    b.type = 'button';
    b.addEventListener('click', alPulsar);
    return b;
  };

  const fila = elemento('div', 'act-fila');
  fila.append(elemento('span', 'act-rotulo', datos.panel.preajustes));
  const preajustes = motor.preajustes.map((id) => {
    const b = boton('act-preajuste', id, () => ordenar('preajuste', { id }));
    b.dataset.preajuste = id;
    fila.append(b);
    return b;
  });
  const diagrama = boton('act-diagrama', datos.diagrama.boton, () => ordenar('diagrama'));
  diagrama.id = 'act-diagrama';
  fila.append(diagrama);

  const lista = elemento('div', 'act-condiciones');
  const interruptores = motor.condiciones.map((id) => {
    const b = boton('act-condicion', null, () => ordenar('condicion', { id, activa: !obtener().condiciones.includes(id) }));
    b.dataset.condicion = id;
    b.append(elemento('strong', null, id), ` ${NOMBRES.get(id) ?? ''}`);
    lista.append(b);
    return b;
  });

  const secuencia = elemento('div', 'act-secuencia');
  const siguiente = boton('act-siguiente', '', () => {
    const id = siguienteDeSecuencia(obtener().condiciones);
    if (id) ordenar('condicion', { id, activa: true });
  });
  siguiente.id = 'act-siguiente';
  const pasos = elemento('ol', 'act-pasos');
  const marcas = SECUENCIA.map((id) => {
    const li = elemento('li', null, id);
    li.dataset.condicion = id;
    pasos.append(li);
    return li;
  });
  secuencia.append(siguiente, pasos);
  contenedor.append(elemento('h2', 'rotulo', `${datos.panel.titulo} · desde esta vista`), fila, lista, secuencia);

  function pintar(e) {
    contenedor.hidden = !panelAbierto(e);
    if (contenedor.hidden) return;
    const r = motor.evaluar(e.condiciones);
    const vigente = motor.preajusteVigente(e.condiciones);
    preajustes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.preajuste === vigente)));
    diagrama.setAttribute('aria-pressed', String(Boolean(e.diagrama)));
    const porId = new Map(r.estado.map((c) => [c.id, c]));
    for (const b of interruptores) {
      const c = porId.get(b.dataset.condicion);
      b.setAttribute('aria-pressed', String(c.activa));
      b.classList.toggle('sin-efecto', c.activa && !c.territorial);
    }
    const id = siguienteDeSecuencia(e.condiciones);
    siguiente.disabled = !id;
    siguiente.textContent = id ? `Activar la siguiente: ${id} · ${NOMBRES.get(id)}` : 'Secuencia completa';
    siguiente.dataset.condicion = id ?? '';
    marcas.forEach((li) => li.classList.toggle('activa', e.condiciones.includes(li.dataset.condicion)));
    secuencia.hidden = !SECUENCIA.length;
  }
  suscribir(['condiciones', 'capas', 'diagrama'], pintar);
  pintar(obtener());
}
