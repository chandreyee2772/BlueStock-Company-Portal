import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { register as registerUser } from '../store/authSlice';
import { toast } from 'react-toastify';
import api from '../api/api'; // <-- Axios instance for API calls

export default function Register() {
  const { register: formRegister, handleSubmit } = useForm();
  const dispatch = useDispatch();

  const onSubmit = async (data) => {
    try {
      // Call backend API instead of direct DB access
      const response = await api.post('/auth/register', data);
      await dispatch(registerUser(response.data)).unwrap();
      toast.success('Registered! Please verify your mobile.');
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Registration failed');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#F8FAFF' }}>
      <div className="card" style={{ display: 'flex', gap: 48, alignItems: 'center', maxWidth: 900 }}>
        <div className="gradient-box" style={{ width: 320, height: 320 }}>
          {/* You can add an image upload here */}
        </div>
        <form style={{ flex: 1, minWidth: 320 }} onSubmit={handleSubmit(onSubmit)}>
          <h2 style={{ fontWeight: 700, marginBottom: 24 }}>Register as a Company</h2>
          <input {...formRegister('full_name')} placeholder="Full Name" required />
          <input {...formRegister('email')} type="email" placeholder="Email" required />
          <input {...formRegister('password')} type="password" placeholder="Password" required />
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="secondary" style={{ flex: 1 }}>Male</button>
            <button type="button" className="secondary" style={{ flex: 1 }}>Female</button>
            <button type="button" className="secondary" style={{ flex: 1 }}>Other</button>
          </div>
          <input {...formRegister('mobile_no')} placeholder="Mobile No" required />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input type="checkbox" />
            <span style={{ fontSize: 12 }}>
              All your information is collected, stored and processed as per our data processing guidelines, by signing on hirenext, you agree to our <a href="#">privacy Policy</a> and <a href="#">terms of use</a>
            </span>
          </div>
          <button type="submit" style={{ width: '100%', marginTop: 24 }}>Register</button>
          <div style={{ marginTop: 24, textAlign: 'center', fontSize: 18 }}>
            Already have an account? <a href="/login">Login</a>
          </div>
        </form>
      </div>
    </div>
  );
}