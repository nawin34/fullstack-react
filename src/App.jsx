import React, { useState } from 'react';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import './index.css';

function App() {
  const [editingUser, setEditingUser] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const handleSuccess = () => {
    setEditingUser(null);
    setRefresh(!refresh);
  };

  return (
    <div className="container">
      <h1>Fullstack User Manager</h1>
      <UserForm selectedUser={editingUser} onSuccess={handleSuccess} />
      <UserList key={refresh} onEdit={setEditingUser} />
    </div>
  );
}

export default App;
