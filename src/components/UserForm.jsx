import React, { useState, useEffect } from 'react';
import api from '../api';

const UserForm = ({ selectedUser, onSuccess }) => {
  const [user, setUser] = useState({ name: '', email: '' });

  useEffect(() => {
    if (selectedUser) setUser(selectedUser);
  }, [selectedUser]);

  const handleChange = (e) =>
    setUser({ ...user, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (user.id) {
      await api.put(`/users/${user.id}`, user);
    } else {
      await api.post('/users', user);
    }
    setUser({ name: '', email: '' });
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{user.id ? 'Edit User' : 'Add User'}</h2>
      <input
        name="name"
        placeholder="Name"
        value={user.name}
        onChange={handleChange}
        required
      />
      <input
        name="email"
        placeholder="Email"
        value={user.email}
        onChange={handleChange}
        required
      />
      <button type="submit">{user.id ? 'Update' : 'Add'}</button>
    </form>
  );
};

export default UserForm;
