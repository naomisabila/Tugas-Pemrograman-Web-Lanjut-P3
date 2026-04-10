import React, { useState, useEffect } from 'react';
import InfoCard from './InfoCard'; 

function App() {
  const [dataService, setDataService] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/f1')
      .then(response => response.json())
      .then(data => {
        setDataService(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Waduh, gagal ngambil data:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial', textAlign: 'center' }}>
      <h1>🏎️ F1 Drivers Line-up Service</h1>
      <p>Data pembalap di bawah ini ditarik langsung dari Backend Express.js</p>
      
      {loading ? (
        <p>Lagi manasin mesin... (Loading data)</p>
      ) : (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px', flexWrap: 'wrap' }}>
          {dataService.map((item) => (
            <InfoCard 
              key={item.id} 
              title={item.nama} 
              description={`${item.deskripsi} (Tim: ${item.tim})`} 
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;