'use client'; // This is the crucial line to add

import React, { useState } from 'react';
import Waterbodies from './components/Waterbodies';
import Landbodies from './components/Landbodies';
import Reptiles from './components/Reptiles';

function Page() {
  const [page, setPage] = useState('main'); // 'main', 'water', 'land', 'reptiles'

  if(page === 'water') return <Waterbodies goBack={() => setPage('main')} />;
  if(page === 'land') return <Landbodies goBack={() => setPage('main')} />;
  if(page === 'reptiles') return <Reptiles goBack={() => setPage('main')} />;

  // Main page
  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Awesome Zoo</h1>
      <p>Location: Puttur</p>
      <p>Speciality: Exotic Animals and Nature Conservation</p>

      <div style={{ marginTop: '30px' }}>
        <button onClick={() => setPage('water')} style={{ margin: '10px' }}>Waterbodies</button>
        <button onClick={() => setPage('land')} style={{ margin: '10px' }}>Landbodies</button>
        <button onClick={() => setPage('reptiles')} style={{ margin: '10px' }}>Reptiles</button>
      </div>
    </div>
  );
}

export default Page;