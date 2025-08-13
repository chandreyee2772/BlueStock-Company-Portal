import React from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Overview', to: '/dashboard' },
  { label: 'Employers Profile', to: '/profile' },
  { label: 'Post a Job', to: '/post-job' },
  { label: 'My Jobs', to: '/my-jobs' },
  { label: 'Saved Candidate', to: '/saved-candidate' },
  { label: 'Plans & Billing', to: '/plans-billing' },
  { label: 'All Companies', to: '/companies' },
  { label: 'Settings', to: '/settings' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div style={{ fontWeight: 700, fontSize: 22, marginBottom: 32, textAlign: 'center' }}>
        <span role="img" aria-label="briefcase">💼</span> Jobpilot
      </div>
      <nav>
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => isActive ? 'active' : ''}
            style={{ padding: '8px 32px', fontSize: 16 }}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div style={{ marginTop: 48, textAlign: 'center', color: '#888', fontSize: 15 }}>
        <NavLink to="/logout">Log-out</NavLink>
      </div>
    </aside>
  );
}