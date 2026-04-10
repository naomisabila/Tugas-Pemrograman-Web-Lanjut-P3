// App.jsx
import React, { useState } from 'react';
import ToggleButton from './ToggleButton';
import InfoCard from './InfoCard';

function App() {
  // Implementasi state management
  const [showCards, setShowCards] = useState(false);

  // Fungsi untuk mengubah state
  const handleToggle = () => {
    setShowCards(!showCards);
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif', textAlign: 'center' }}>
      <h1>Dashboard Interaktif Sederhana</h1>
      <p>Klik tombol di bawah ini untuk melihat interaksi antar komponen.</p>
      
      {/* Komponen Button berinteraksi dengan state di App */}
      <ToggleButton onToggle={handleToggle} isToggled={showCards} />

      {/* Render kondisional berdasarkan state */}
      {showCards && (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '20px', 
          marginTop: '30px',
          flexWrap: 'wrap'
        }}>
          {/* Komponen Card menggunakan Props */}
          <InfoCard 
            title="React JS" 
            description="Library JavaScript populer untuk membangun antarmuka pengguna berbasis komponen." 
          />
          <InfoCard 
            title="State Management" 
            description="Pengelolaan data (state) seperti useState untuk membuat UI yang reaktif dan dinamis." 
          />
          <InfoCard 
            title="Props" 
            description="Mekanisme untuk mengirimkan data dari komponen induk ke komponen anak." 
          />
        </div>
      )}
    </div>
  );
}

export default App;