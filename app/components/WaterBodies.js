import React from 'react';

function Waterbodies({ goBack }) {
  const waterAnimals = [
    { name: 'Dolphin', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRclORke4pAH5PShtVBhfGfE5jsEidwMrssyQ&s' },
    { name: 'Shark', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Corl0207_%2828225976491%29.jpg/500px-Corl0207_%2828225976491%29.jpg' },
    { name: 'Octopus', img: 'https://images.indianexpress.com/2025/06/Octopus.jpg?w=640' },
    { name: 'Penguin', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/South_Shetland-2016-Deception_Island%E2%80%93Chinstrap_penguin_%28Pygoscelis_antarctica%29_04.jpg/500px-South_Shetland-2016-Deception_Island%E2%80%93Chinstrap_penguin_%28Pygoscelis_antarctica%29_04.jpg' },
  ];

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Water Animals</h1>
      <button onClick={goBack} style={{ marginBottom: '20px' }}>Back</button>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
        {waterAnimals.map((animal, index) => (
          <div key={index} style={{ textAlign: 'center' }}>
            <img src={animal.img} alt={animal.name} style={{ width: '150px', height: '150px', objectFit: 'cover' }} />
            <p>{animal.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Waterbodies;
