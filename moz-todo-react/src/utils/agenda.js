/*
 * Lógica pura para la agenda del festival (RA2).
 * Se evita mutar los arrays recibidos: las funciones que modifican listas
 * o las ordenan devuelven copias nuevas.
 */

export function hora(minutos) {
  const totalMinutos = Number(minutos) || 0;
  const horas = Math.floor(totalMinutos / 60);
  const mins = totalMinutos % 60;

  // Operador ternario para formatear horas y minutos con dos dígitos
  const hh = horas < 10 ? `0${horas}` : `${horas}`;
  const mm = mins < 10 ? `0${mins}` : `${mins}`;
  return `${hh}:${mm}`;
}

export function duracion(concierto) {
  return concierto.fin - concierto.inicio;
}

export function solapan(a, b) {
  // Dos franjas solapan si cada una empieza antes de que termine la otra
  return a.inicio < b.fin && b.inicio < a.fin;
}

export function motivoRechazo(agenda, candidato) {
  // Bucle for con incremento para comprobar si el id ya está en la agenda
  for (let i = 0; i < agenda.length; i++) {
    if (agenda[i].id === candidato.id) {
      return `Ya has añadido "${candidato.artista}" a tu agenda.`;
    }
  }

  // Bucle for...of para comprobar si el horario solapa con algún concierto guardado
  for (const existente of agenda) {
    if (solapan(existente, candidato)) {
      return `Solapa con "${existente.artista}" (${hora(existente.inicio)} - ${hora(existente.fin)}).`;
    }
  }

  return '';
}

export function minutosTotales(agenda) {
  let suma = 0;
  for (const m of agenda) {
    suma += duracion(m);
  }
  return suma;
}

/* Mensaje basico*/
export function registrarLog(mensaje) {
  console.info(`[Agenda] ${mensaje}`);
}

export function filtrar(conciertos, texto, genero) {
  const textoLimpio = (texto || '').trim().toLowerCase();
  const generoFiltro = genero || 'todos';

  const filtrados = conciertos.filter((c) => {
    const coincideArtista =
      textoLimpio === '' || c.artista.toLowerCase().includes(textoLimpio);
    const coincideGenero = generoFiltro === 'todos' || c.genero === generoFiltro;
    return coincideArtista && coincideGenero;
  });

  // Copia con spread antes de ordenar para no mutar el array original
  return [...filtrados].sort((a, b) => a.inicio - b.inicio);
}

export function agregar(agenda, candidato) {
  const motivo = motivoRechazo(agenda, candidato);
  if (motivo) {
    return { agenda, mensaje: motivo };
  }

  const nuevaAgenda = [...agenda, candidato].sort((a, b) => a.inicio - b.inicio);
  return {
    agenda: nuevaAgenda,
    mensaje: `Añadido ${candidato.artista} (${hora(candidato.inicio)}).`,
  };
}

export function quitar(agenda, id) {
  return agenda.filter((c) => c.id !== id);
}
