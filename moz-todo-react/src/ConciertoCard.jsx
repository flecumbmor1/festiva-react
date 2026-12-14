import {hora} from './utils/agenda'
function ConciertoCard({ concierto }) {
    // Manejador de prueba para el botón de acción
    const manejarReserva = () => {
        console.log(`Acción de prueba: interesado en el concierto de ${concierto.artista}`);
        alert(`Has seleccionado el concierto de ${concierto.artista} (${concierto.horario})`);
    };

    return (
        <article className='tarjeta-js'>
            <h2>{concierto.artista}</h2>
            <p className='tipo-tarjeta'><strong>Género:</strong> {concierto.genero}</p>
            <p><strong>Horario:</strong> {hora(concierto.inicio)} - {hora(concierto.fin)}</p>
            <p><strong>Artista:</strong> {concierto.artista}</p>
            <button type="button" onClick={manejarReserva}>
                Me interesa
            </button>
        </article>
    );
}

export default ConciertoCard;
