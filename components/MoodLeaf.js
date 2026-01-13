// src/components/MoodLeaf.js
import React from 'react';

export default function MoodLeaf({ mood, color, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        backgroundColor: color,
        padding: 20,
        margin: 10,
        borderRadius: 20,
        textAlign: 'center',
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
        cursor: 'pointer',
        boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
        transition: 'transform 0.2s',
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      {mood}
    </div>
  );
}

