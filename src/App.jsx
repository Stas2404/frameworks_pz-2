import React from 'react';
import UserList from './UserList';
import JsonVisualizer from './JsonVisualizer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <nav style={{ marginBottom: '20px', textAlign: 'right' }}>
        <a href="/index.html" className="link-back">
          ← Повернутися до рівня 1
        </a>
      </nav>

      <div className="card">
        <h2>Керування користувачами</h2>
        <UserList />
      </div>

      <div className="card">
        <h2>Візуалізатор JSON-даних</h2>
        <JsonVisualizer />
      </div>
    </div>
  );
}

export default App;