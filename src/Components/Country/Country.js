import React,{useState} from 'react'

function Country() {
  
  const capitalData = {
    "London": "United Kingdom",
    "Delhi" : "India",
    "Berlin": "Germany",
    "Ottawa": "Canada",
    "Canberra": "Australia",
    "Cairo": "Egypt"
  };

  const [selectedCapital, setSelectedCapital] = useState("");

  return (
    <div style={{ padding: '20px', textAlign: 'center', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h3>Countries and Capital</h3>
      
      <select 
        value={selectedCapital} 
        onChange={(e) => setSelectedCapital(e.target.value)}
        style={{ padding: '5px', borderRadius: '4px' }}
      >
        <option value="">-- Select a Capital --</option>
        {Object.keys(capitalData).map((capital) => (
          <option key={capital} value={capital}>
            {capital}
          </option>
        ))}
      </select>

      {selectedCapital && (
        <div style={{ marginTop: '20px', fontSize: '1.2rem' }}>
          <strong>{selectedCapital}</strong> is the capital of <strong>{capitalData[selectedCapital]}</strong>.
        </div>
      )}
    </div>
  );
};

      

export default Country
