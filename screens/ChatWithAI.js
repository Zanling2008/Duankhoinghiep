// src/screens/ChatWithAI.js
import React, { useState } from 'react';
import { sendMessageToOpenAI } from '../services/openai';

export default function ChatWithAI() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const handleSend = async () => {
    if (!input) return;
    const userMessage = { sender: 'user', text: input };
    setMessages([...messages, userMessage]);
    setInput('');

    const aiResponse = await sendMessageToOpenAI(input);
    setMessages((prev) => [...prev, { sender: 'ai', text: aiResponse }]);
  };

  return (
    <div style={{ padding: 20, maxWidth: 600, margin: '0 auto' }}>
      <div style={{ minHeight: 300, marginBottom: 10, border: '1px solid #ccc', padding: 10, overflowY: 'auto' }}>
        {messages.map((m, i) => (
          <div key={i} style={{ textAlign: m.sender === 'ai' ? 'left' : 'right', margin: '5px 0' }}>
            <span style={{ display: 'inline-block', padding: 10, borderRadius: 10, backgroundColor: m.sender === 'ai' ? '#eee' : '#1E90FF', color: m.sender === 'ai' ? '#000' : '#fff' }}>
              {m.text}
            </span>
          </div>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Nhập tin nhắn..."
        style={{ width: '80%', padding: 10, borderRadius: 10, border: '1px solid #ccc', marginRight: 10 }}
      />
      <button onClick={handleSend} style={{ padding: '10px 20px', borderRadius: 10, backgroundColor: '#1E90FF', color: '#fff', border: 'none', cursor: 'pointer' }}>Gửi</button>
    </div>
  );
}
