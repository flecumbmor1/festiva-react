import { useState, useEffect } from 'react';
import { conciertos } from './data/conciertos';
import { filtrar, agregar, quitar, hora, minutosTotales } from './utils/agenda';
import ConciertoList from './ConciertoList';

function Cartel({ items, onAgregar, textoBoton }) {
  return (
    <section>
      <h2>Cartel ({items.length})</h2>
      <ConciertoList conciertos={items} onAccion={onAgregar} textoBoton={textoBoton}  />
    </section>
  );
}

export default function App() {
  const [conciertos,setConciertos] = useState([]);
  const [texto, setTexto] = useState('');
  const [genero, setGenero] = useState('todos');
  const [consulta, setConsulta] = useState({ texto: '', genero: 'todos' });
 // ARRAY DE AGENDA
  const [agenda, setAgenda] = useState([]);
  const [mensaje, setMensaje] = useState('');
 useEffect(() => {
  // Pedir conciertos
fetch("/api/conciertos")
    .then(res => res.json())
    .then(body => setConciertos(body))
    .catch(err => console.error('Error cargando conciertos:', err));
}, []);

  const cartel = filtrar(conciertos, consulta.texto, consulta.genero);
  const generos = [...new Set(conciertos.map(c => c.genero))];
  function seleccionar(concierto) {
    const resultado = agregar(agenda, concierto);
    setAgenda(resultado.agenda);
    setMensaje(resultado.mensaje);
  }
  function eliminar(concierto) {
  setAgenda(actual => quitar(actual, concierto.id));
  setMensaje('');
}
  return <main><h1>Festival React</h1>
    <form onSubmit={e => { e.preventDefault(); setConsulta({ texto, genero }); }}>
      <label htmlFor="artista">Artista</label>
      <input id="artista" value={texto} onChange={e => setTexto(e.target.value)} />
      <label htmlFor="genero">Género</label>
      <select id="genero" value={genero} onChange={e => setGenero(e.target.value)}>
        <option value="todos">Todos</option>
        {generos.map(g => <option key={g}>{g}</option>)}
      </select>
      <button type="submit">Consultar</button>
    </form>
    <Cartel items={cartel} onAgregar={seleccionar} textoBoton="Añadir" />
    <section><h2>Mi agenda · {minutosTotales(agenda)} min</h2>
      <p role="status">{mensaje}</p>
      <ConciertoList conciertos={agenda} onAccion={eliminar} textoBoton="Quitar"  />
    </section>
  </main>;
}
