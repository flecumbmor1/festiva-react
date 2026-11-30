import { useState } from 'react';
import { conciertos } from './data/conciertos';
import { filtrar, agregar, quitar, hora, minutosTotales } from './utils/agenda';

function Cartel({ items, onAgregar }) {
  return <section><h2>Cartel ({items.length})</h2><ul>
    {items.map(c => <li key={c.id}>{c.artista} · {hora(c.inicio)} <button type="button" onClick={() => onAgregar(c)}>Añadir</button></li>)}
  </ul></section>;
}

export default function App() {
  const [texto, setTexto] = useState('');
  const [genero, setGenero] = useState('todos');
  const [consulta, setConsulta] = useState({ texto: '', genero: 'todos' });
  const [agenda, setAgenda] = useState([]);
  const [mensaje, setMensaje] = useState('');
  const generos = [...new Set(conciertos.map(c => c.genero))];
  const cartel = filtrar(conciertos, consulta.texto, consulta.genero);
  function seleccionar(concierto) {
    const resultado = agregar(agenda, concierto);
    setAgenda(resultado.agenda);
    setMensaje(resultado.mensaje);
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
    <Cartel items={cartel} onAgregar={seleccionar} />
    <section><h2>Mi agenda · {minutosTotales(agenda)} min</h2>
      <p role="status">{mensaje}</p><ul>
      {agenda.map(c => <li key={c.id}>{c.artista} <button type="button" onClick={() => setAgenda(actual => quitar(actual, c.id))}>Quitar</button></li>)}
      </ul>
    </section>
  </main>;
}
