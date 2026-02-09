import React from 'react';
import './CharacterCard.css';

const CharacterCard = () => {
  const characters = [
    { name: "Rick Sanchez", status: "Alive", img: "https://rickandmortyapi.com/api/character/avatar/1.jpeg", origin: "Earth C-137" },
    { name: "Morty Smith", status: "Alive", img: "https://rickandmortyapi.com/api/character/avatar/2.jpeg", origin: "Earth C-137" },
    { name: "Summer Smith", status: "Alive", img: "https://rickandmortyapi.com/api/character/avatar/3.jpeg", origin: "Earth C-137" },
    { name: "Beth Smith", status: "Alive", img: "https://rickandmortyapi.com/api/character/avatar/4.jpeg", origin: "Earth C-137" }
  ];

  return (
    <div className="luxury-section">
      <div className="luxury-grid">
        {characters.map((char, index) => (
          <div className="luxury-card" key={index}>
            <div className="image-container">
              <img src={char.img} alt={char.name} />
              <div className="status-badge">{char.status}</div>
            </div>
            <div className="luxury-details">
              <h3>{char.name}</h3>
              <p className="luxury-origin">ORIGIN: {char.origin}</p>
              <div className="divider"></div>
              <button className="view-details">VIEW DOSSIER</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CharacterCard;