import ConciertoCard from './ConciertoCard';

function ConciertoList({ conciertos, onAccion, textoBoton }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
      {conciertos.map((c) => (
        <ConciertoCard 
          key={c.id} 
          concierto={c} 
          onAccion={onAccion} 
          textoBoton={textoBoton}
        />
      ))}
    </div>
  );
}

export default ConciertoList;
