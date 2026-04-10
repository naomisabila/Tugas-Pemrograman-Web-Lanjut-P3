// ToggleButton.jsx
import React from 'react';

function ToggleButton({ onToggle, isToggled }) {
  const buttonStyle = {
    padding: '10px 20px',
    fontSize: '16px',
    cursor: 'pointer',
    backgroundColor: isToggled ? '#dc3545' : '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontWeight: 'bold'
  };

  return (
    <button style={buttonStyle} onClick={onToggle}>
      {isToggled ? "Sembunyikan Kartu" : "Tampilkan Kartu"}
    </button>
  );
}

export default ToggleButton;