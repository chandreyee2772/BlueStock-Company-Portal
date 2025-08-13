import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { useCompanyProfile } from '../api/companyHooks';
import { useSelector } from 'react-redux';

export default function Dashboard() {
  const { data: company } = useCompanyProfile();
  const user = useSelector(state => state.auth.user);
  const [form, setForm] = useState({ company_name:'', address:'', city:'', state:'', country:'', postal_code:'', website:'', industry:'' });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/company/profile');
        if (res.data.data) setForm(res.data.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/company/register', form);
      setForm(res.data.data);
      setMsg('Profile saved');
    } catch (err) {
      setMsg(err?.response?.data?.message || 'Error');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  return (
    <div className="card">
      <h2>Welcome, {user?.full_name}</h2>
      <button onClick={logout} style={{float:'right'}}>Logout</button>
      <h3>Company Profile</h3>
      {company ? (
        <div>
          <img src={company.logo_url} alt="Logo" style={{ width: 80 }} />
          <img src={company.banner_url} alt="Banner" style={{ width: 160 }} />
          <div>Name: {company.company_name}</div>
          <div>Industry: {company.industry}</div>
          <div>Website: {company.website}</div>
          <div>Address: {company.address}, {company.city}, {company.state}, {company.country} {company.postal_code}</div>
          <div>Description: {company.description}</div>
        </div>
      ) : <div>No company profile found.</div>}
      <hr/>
      <h3>Create / Update Profile</h3>
      <form onSubmit={submit}>
        <input name="company_name" placeholder="Company name" value={form.company_name} onChange={handle} />
        <input name="address" placeholder="Address" value={form.address} onChange={handle} />
        <input name="city" placeholder="City" value={form.city} onChange={handle} />
        <input name="state" placeholder="State" value={form.state} onChange={handle} />
        <input name="country" placeholder="Country" value={form.country} onChange={handle} />
        <input name="postal_code" placeholder="Postal code" value={form.postal_code} onChange={handle} />
        <input name="website" placeholder="Website" value={form.website} onChange={handle} />
        <input name="industry" placeholder="Industry" value={form.industry} onChange={handle} />
        <button type="submit">Save Profile</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
