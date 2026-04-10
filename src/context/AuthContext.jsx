import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);

  // Load state from local storage on mount
  useEffect(() => {
    const storedUsers = localStorage.getItem('inkwell_users');
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    }
    const storedUser = localStorage.getItem('inkwell_currentUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  const signup = (name, email, password, role) => {
    const emailExists = users.some((u) => u.email === email);
    if (emailExists) {
      throw new Error('Email is already registered!');
    }
    
    const newUser = { id: Date.now(), name, email, password, role };
    const updatedUsers = [...users, newUser];
    
    setUsers(updatedUsers);
    localStorage.setItem('inkwell_users', JSON.stringify(updatedUsers));
    
    setCurrentUser(newUser);
    localStorage.setItem('inkwell_currentUser', JSON.stringify(newUser));
  };

  const login = (email, password) => {
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) {
      throw new Error('Invalid email or password!');
    }
    setCurrentUser(user);
    localStorage.setItem('inkwell_currentUser', JSON.stringify(user));
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('inkwell_currentUser');
  };

  return (
    <AuthContext.Provider value={{ currentUser, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
