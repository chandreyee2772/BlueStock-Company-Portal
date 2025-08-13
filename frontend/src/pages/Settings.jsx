import React, { useState } from 'react';

const tabs = [
  { label: 'Company Info', key: 'company' },
  { label: 'Founding Info', key: 'founding' },
  { label: 'Social Media Profile', key: 'social' },
  { label: 'Account Setting', key: 'account' },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState('company');

  return (
    <div className="main-content">
      <h2 style={{ fontWeight: 700, marginBottom: 24 }}>Settings</h2>
      <div className="tabs">
        {tabs.map(tab => (
          <div
            key={tab.key}
            className={`tab${activeTab === tab.key ? ' active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </div>
        ))}
      </div>
      <div className="card">
        {activeTab === 'company' && <CompanyInfo />}
        {activeTab === 'founding' && <FoundingInfo />}
        {activeTab === 'social' && <SocialMediaProfile />}
        {activeTab === 'account' && <AccountSetting />}
      </div>
      <div className="footer">
        © 2021 Jobpilot - Job Board. All rights Reserved
      </div>
    </div>
  );
}

// --- Subcomponents for each tab ---

function CompanyInfo() {
  return (
    <form>
      <div style={{ display: 'flex', gap: 32 }}>
        <div>
          <label>Upload Logo</label>
          <div className="gradient-box" style={{ width: 180, height: 180, marginBottom: 8 }}>
            <span>Browse photo or drop here</span>
          </div>
          <small>Max photo size 5 MB.</small>
        </div>
        <div>
          <label>Banner Image</label>
          <div className="gradient-box" style={{ width: 320, height: 180, marginBottom: 8 }}>
            <span>Browse photo or drop here</span>
          </div>
          <small>Banner images optimal dimension 1520x400.</small>
        </div>
      </div>
      <input type="text" placeholder="Company name" />
      <textarea rows={4} placeholder="Write down about your company here. Let the candidate know who we are..." />
      <button type="submit">Save Change</button>
    </form>
  );
}

function FoundingInfo() {
  return (
    <form style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 16 }}>
        <select><option>Select Organization Type</option></select>
        <select><option>Select Industry Types</option></select>
        <select><option>Select Team Size</option></select>
      </div>
      <div style={{ display: 'flex', gap: 16 }}>
        <input type="date" placeholder="Year of Establishment" />
        <input type="url" placeholder="Company Website" />
      </div>
      <textarea rows={4} placeholder="Tell us what Vision of your company..." />
      <button type="submit">Save Changes</button>
    </form>
  );
}

function SocialMediaProfile() {
  return (
    <form>
      {[ 'Facebook', 'Twitter', 'Instagram', 'Youtube' ].map((platform, idx) => (
        <div key={platform} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 8 }}>
          <select style={{ width: 120 }}>
            <option>{platform}</option>
          </select>
          <input type="url" placeholder="Profile link/url..." style={{ flex: 1 }} />
          <button type="button" className="secondary" style={{ padding: '4px 12px' }}>✕</button>
        </div>
      ))}
      <button type="button" className="secondary" style={{ marginBottom: 16 }}>Add New Social Link</button>
      <button type="submit">Save Changes</button>
    </form>
  );
}

function AccountSetting() {
  return (
    <form>
      <h4>Contact Information</h4>
      <input type="text" placeholder="Map Location" />
      <div style={{ display: 'flex', gap: 16 }}>
        <select style={{ width: 100 }}>
          <option>+880</option>
        </select>
        <input type="tel" placeholder="Phone number..." style={{ flex: 1 }} />
      </div>
      <input type="email" placeholder="Email address" />
      <button type="submit">Save Changes</button>
      <hr style={{ margin: '32px 0' }} />
      <h4>Change Password</h4>
      <div style={{ display: 'flex', gap: 16 }}>
        <input type="password" placeholder="Current Password" />
        <input type="password" placeholder="New Password" />
        <input type="password" placeholder="Confirm Password" />
      </div>
      <button type="submit">Change Password</button>
      <hr style={{ margin: '32px 0' }} />
      <h4>Delete Your Company</h4>
      <p style={{ color: '#888', fontSize: 15 }}>
        If you delete your Jobpilot account, you will no longer be able to get information about the matched jobs, following employers, job alert, shortlisted jobs and more. You will be abandoned from all the services of Jobpilot.com.
      </p>
      <button type="button" className="secondary" style={{ color: '#FF4D4F', borderColor: '#FF4D4F' }}>Close Account</button>
    </form>
  );
}