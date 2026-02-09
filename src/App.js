// src/App.js
import React from 'react';
import Header from './components/Header'; // Importing the Header we just made
import CharacterCard from './components/CharacterCard';

function App() {
  return (
    <div className="App">
      <Header />
      <CharacterCard />
      </div>
  );
}

// THIS was likely missing or written incorrectly:
export default App;