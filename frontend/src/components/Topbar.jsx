import React from 'react';

export default function Topbar() {
  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <span style={{ fontWeight: 700, fontSize: 24, color: '#5C7FFF' }}>
          <span role="img" aria-label="briefcase">💼</span> Jobpilot
        </span>
        <nav style={{ display: 'flex', gap: 32 }}>
          <a href="#">Home</a>
          <a href="#">Find Candidate</a>
          <a href="#">Dashboard</a>
          <a href="#">My Jobs</a>
          <a href="#">Applications</a>
          <a href="#">Customer Supports</a>
        </nav>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <span>📞 +1-202-555-0178</span>
        <span role="img" aria-label="flag">🇺🇸</span>
        <span>English ▼</span>
        <button style={{ background: '#fff', color: '#5C7FFF', border: '1px solid #5C7FFF', borderRadius: 8, padding: '8px 16px', fontWeight: 600 }}>Post A Jobs</button>
        <span role="img" aria-label="instagram" style={{ fontSize: 24 }}>📸</span>
      </div>
    </header>
  );
}