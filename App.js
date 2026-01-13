// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MoodSelection from './screens/MoodSelection';
import MoodAdvice from './screens/MoodAdvice';
import ChatWithAI from './screens/ChatWithAI';
import FooterNotice from './components/FooterNotice';

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<MoodSelection />} />
            <Route path="/advice" element={<MoodAdvice />} />
            <Route path="/chat" element={<ChatWithAI />} />
          </Routes>
        </div>
        <FooterNotice />
      </div>
    </Router>
  );
}

export default App;
