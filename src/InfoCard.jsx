// InfoCard.jsx
import React from 'react';

function InfoCard({ title, description }) {
  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '16px',
    margin: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    backgroundColor: '#fff',
    flex: 1
  };

  return (
    <div style={cardStyle}>
      <h3 style={{ marginTop: 0, color: '#333' }}>{title}</h3>
      <p style={{ color: '#666' }}>{description}</p>
    </div>
  );
}

export default InfoCard;