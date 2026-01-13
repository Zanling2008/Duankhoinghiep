// src/screens/MoodAdvice.js
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const adviceMap = {
  'Vui': ['Chia sẻ niềm vui với người thân', 'Thực hiện sở thích yêu thích'],
  'Buồn': ['Nghe nhạc nhẹ nhàng', 'Viết nhật ký cảm xúc'],
  'Tức giận': ['Thở sâu và đếm đến 10', 'Đi dạo ngoài trời'],
  'Lo lắng': ['Thiền 5-10 phút', 'Viết ra nỗi lo và tìm giải pháp'],
  'Sợ hãi': ['Đối diện từ từ với nỗi sợ', 'Tham khảo ý kiến chuyên gia'],
  'Trống rỗng': ['Tìm hoạt động ý nghĩa', 'Kết nối với bạn bè hoặc cộng đồng']
};

export default function MoodAdvice() {
  const location = useLocation();
  const navigate = useNavigate();
  const mood = location.state?.mood || 'Chưa chọn';

  const adviceList = adviceMap[mood] || ['Hãy chăm sóc bản thân'];

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ marginBottom: 20 }}>{mood}</h2>
      <ul>
        {adviceList.map((advice, i) => (
          <li key={i} style={{ marginBottom: 10, fontSize: 18 }}>{advice}</li>
        ))}
      </ul>
      <button
        onClick={() => navigate('/')}
        style={{
          marginTop: 20,
          padding: '10px 20px',
          borderRadius: 10,
          border: 'none',
          backgroundColor: '#1E90FF',
          color: '#fff',
          cursor: 'pointer'
        }}
      >
        Quay lại
      </button>
    </div>
  );
}
