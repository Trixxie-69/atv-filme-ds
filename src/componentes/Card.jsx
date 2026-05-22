
import { useState } from 'react';

function Card({ capa, titulo, genero, ano, nota }) {
  // Estado para controlar se o filme foi assistido ou não
  const [assistido, setAssistido] = useState(false);

  const alternarAssistido = () => {
    setAssistido(!assistido);
    console.log(`Filme ${titulo}: alterado para ${!assistido ? 'Assistido' : 'Não Assistido'}`);
  };

  return (
    <div className='div'>
      <h1>{titulo}</h1>
      
      <img src={capa} alt={`Capa do filme ${titulo}`} />
      
      <p>Gênero: {genero}</p>
      <p>Ano: {ano}</p>
      <p>Nota: {nota} / 10</p>

      {/* O botão muda de classe e texto baseado no estado 'assistido' */}
      <button 
        className={`card-button ${assistido ? 'assistido' : ''}`} 
        onClick={alternarAssistido}
      >
        {assistido ? '✓ Assistido' : 'Marcar como assistido'}
      </button>
    </div>
  );
}

export default Card;