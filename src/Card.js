import React from 'react';
import './styles.css';

function Card({ profile, onLike, onSkip }) {
  return (
    <div className="card">
      <img src={profile.image} alt={profile.name} className="card-img" />
      <div className="card-info">
        <h2>{profile.name}</h2>
        <p>{profile.description}</p>
        <div className="buttons">
          <button className="skip" onClick={() => onSkip(profile.id)}>💔 Пропустить</button>
          <button className="like" onClick={() => onLike(profile.id)}>💚 Нравится</button>
        </div>
      </div>
    </div>
  );
}

export default Card;
