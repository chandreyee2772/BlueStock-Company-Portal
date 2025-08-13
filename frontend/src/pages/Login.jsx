import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email:'', password:'' });
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setMsg('Logged in');
      nav('/dashboard');
    } catch (err) {
      setMsg(err?.response?.data?.message || 'Error');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#F8FAFF' }}>
      <div className="card" style={{ display: 'flex', gap: 48, alignItems: 'center', maxWidth: 900 }}>
        <div className="gradient-box" style={{ width: 320, height: 320 }}>
          <span style={{ color: '#fff', fontSize: 32, opacity: 0.3 }}>IMG Placeholder</span>
        </div>
        <form style={{ flex: 1, minWidth: 320 }} onSubmit={submit}>
          <h2 style={{ fontWeight: 700, marginBottom: 24 }}>Login as a Company</h2>
          <input name="email" type="email" placeholder="Email ID" value={form.email} onChange={handle} required />
          <a href="#" style={{ color: '#5C7FFF', fontSize: 13 }}>Login with OTP</a>
          <input name="password" type="password" placeholder="Enter your password" value={form.password} onChange={handle} required />
          <a href="#" style={{ color: '#5C7FFF', fontSize: 13 }}>🔐 Forgot Password ?</a>
          <button type="submit" style={{ width: '100%', marginTop: 24 }}>Login</button>
          <div style={{ marginTop: 24, textAlign: 'center', fontSize: 18 }}>
            Don’t have an account? <a href="/register">Sign up</a>
          </div>
          <p>{msg}</p>
        </form>
      </div>
    </div>
  );
}
