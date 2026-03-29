import React, { useState } from 'react';

const UserForm = ({ onAddUser }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [group, setGroup] = useState('Інші');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return alert("Заповніть усі поля!");

    onAddUser({ id: Date.now(), name, email, group });

    setName('');
    setEmail('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc' }}>
      <h3>Додати нового користувача</h3>
      <input 
        placeholder="Ім'я" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      />
      <input 
        placeholder="Email" 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
        style={{ marginLeft: '10px' }}
      />
      <select value={group} onChange={(e) => setGroup(e.target.value)} style={{ marginLeft: '10px' }}>
        <option value="ЦА">ЦА</option>
        <option value="Постійні клієнти">Постійні клієнти</option>
        <option value="Інші">Інші</option>
      </select>
      <button type="submit" style={{ marginLeft: '10px' }}>Додати</button>
    </form>
  );
};

export default UserForm;