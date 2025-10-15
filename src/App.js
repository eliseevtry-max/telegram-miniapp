import React, { useState } from 'react';
import WebApp from '@twa-dev/sdk';
import profilesData from './data';
import Card from './Card';
import './styles.css';

function App() {
  const [profiles, setProfiles] = useState(profilesData);
  const [current, setCurrent] = useState(0);

  const handleLike = (id) => {
    WebApp.HapticFeedback.impactOccurred('light');
    alert(`Вы лайкнули ${profiles[current].name}`);
    setCurrent(current + 1);
  };

  const handleSkip = () => {
    setCurrent(current + 1);
  };

  if (current >= profiles.length) {
    return <h2 className="end">Карточки закончились 💫</h2>;
  }

  return (
    <div className="app">
      <h1>Профили</h1>
      <Card
        profile={profiles[current]}
        onLike={handleLike}
        onSkip={handleSkip}
      />
    </div>
  );
}

export default App;
