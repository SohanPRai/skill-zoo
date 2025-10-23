import React from 'react';

function Landbodies({ goBack }) {
  const landAnimals = [
    { name: 'Lion', img: 'https://a-z-animals.com/media/2023/08/shutterstock-735713020-huge-licensed-scaled-1024x821.jpg' },
    { name: 'Elephant', img: 'https://cms.bbcearth.com//sites/default/files/factfiles/2024-07/el2.jpg' },
    { name: 'Tiger', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOxxY89dq4fUgnQHR-N-QeBdpCNmKkc6AF6A&s' },
    { name: 'Giraffe', img: 'https://via.placeholder.com/150?text=Giraffe' },
  ];

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Land Animals</h1>
      <button onClick={goBack} style={{ marginBottom: '20px' }}>Back</button>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
        {landAnimals.map((animal, index) => (
          <div key={index} style={{ textAlign: 'center' }}>
            <img src={animal.img} alt={animal.name} style={{ width: '150px', height: '150px', objectFit: 'cover' }} />
            <p>{animal.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Landbodies;
