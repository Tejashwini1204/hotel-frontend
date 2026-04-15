import React, { useState } from 'react';
import axios from 'axios';

const API = "http://localhost:5000";

function Login({ setToken }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const register = async () => {
    try {
      await axios.post(`${API}/auth/register`, { email, password });
      alert("User registered! Now login.");
    } catch (err) {
      alert("User already exists");
    }
  };

  const login = async () => {
    try {
      const res = await axios.post(`${API}/auth/login`, { email, password });
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
    } catch (err) {
      alert("Invalid email or password");
    }
  };

  return (
    <div style={{ padding: 50 }}>
      <h2>Login / Signup</h2>

      <input
        placeholder="Email"
        onChange={e => setEmail(e.target.value)}
      /><br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setPassword(e.target.value)}
      /><br /><br />

      <button onClick={login}>Login</button>
      <button onClick={register} style={{ marginLeft: 10 }}>
        Signup
      </button>
    </div>
  );
}

export default Login;