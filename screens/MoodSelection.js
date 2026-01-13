// src/screens/MoodSelection.js
import React from 'react';
import MoodLeaf from '../components/MoodLeaf';
import { useNavigate } from 'react-router-dom';

const moods = [
  { name: 'Vui', color: '#FFD700' },
  { name: 'Buồn', color: '#1E90FF' },
  { name: 'Tức giận', color: '#FF4500' },
  { name: 'Lo lắng', color: '#9370DB' },
  { name: 'Sợ hãi', color: '#8B0000' },
  { name: 'Trống rỗng', color: '#708090' },
];

export default function MoodSelection() {
  const navigate = useNavigate();

  const handleClick = (mood) => {
    navigate('/advice', { state: { mood } });
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', padding: 20 }}>
      {moods.map((m) => (
        <MoodLeaf key={m.name} mood={m.name} color={m.color} onClick={() => handleClick(m.name)} />
      ))}
    </div>
  );
}

