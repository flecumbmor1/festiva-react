import { hora } from './utils/agenda';

function ConciertoCard({ concierto, onAccion, textoBoton }) {

return (
    <article className='tarjeta-js'>
      <h2>{concierto.artista}</h2>
      <p className='tipo-tarjeta'><strong>Género:</strong> {concierto.genero}</p>
      <p><strong>Horario:</strong> {hora(concierto.inicio)} - {hora(concierto.fin)}</p>
      <p><strong>Artista:</strong> {concierto.artista}</p>
      
      <button type="button" onClick={() => onAccion(concierto)}>
          {textoBoton}
        </button>
    </article>
  );
}

export default ConciertoCard;

