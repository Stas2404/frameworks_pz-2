import React, { useState } from 'react';

const JsonVisualizer = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target.result);
        setData(Array.isArray(json) ? json : [json]);
        setError(null);
      } catch (err) {
        setError("Помилка: Неправильний формат JSON-файлу");
        setData([]);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Візуалізатор JSON</h1>
      <input type="file" accept=".json" onChange={handleFileUpload} />
      
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {data.length > 0 && (
        <table border="1" style={{ marginTop: '20px', width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {Object.keys(data[0]).map((key) => (
                <th key={key} style={{ padding: '10px', background: '#f4f4f4' }}>{key}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index}>
                {Object.values(row).map((val, i) => (
                  <td key={i} style={{ padding: '10px' }}>
                    {typeof val === 'object' ? JSON.stringify(val) : String(val)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default JsonVisualizer;