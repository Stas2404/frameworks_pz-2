import React, { useState } from 'react';
import UserForm from './UserForm';

const UserList = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Сергій", email: "sergiy@example.com", group: "Інші" },
    { id: 2, name: "Олена", email: "olena@test.ua", group: "ЦА" },
    { id: 3, name: "Іван", email: "ivan@work.com", group: "Постійні клієнти" },
  ]);

  const addUser = (newUser) => {
    setUsers([...users, newUser]);
  };

  const handleGroupChange = (id, newGroup) => {
    setUsers(users.map(u => u.id === id ? { ...u, group: newGroup } : u));
  };

  return (
    <div>
      <UserForm onAddUser={addUser} />

      <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Ім'я</th>
            <th>Email</th>
            <th>Група</th>
            <th>Дія</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.group}</td>
              <td>
                <select value={user.group} onChange={(e) => handleGroupChange(user.id, e.target.value)}>
                  <option value="ЦА">ЦА</option>
                  <option value="Постійні клієнти">Постійні клієнти</option>
                  <option value="Інші">Інші</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;