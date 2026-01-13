// src/services/openai.js
import axios from 'axios';

const OPENAI_API_KEY = 'YOUR_OPENAI_API_KEY'; // Thay bằng API key của bạn

export async function sendMessageToOpenAI(message) {
  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: message }]
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
        },
      }
    );
    return response.data.choices[0].message.content;
  } catch (err) {
    console.error(err);
    return 'Xin lỗi, tôi không thể trả lời lúc này.';
  }
}

