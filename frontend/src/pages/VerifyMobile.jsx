import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import api from '../api/api';
import { toast } from 'react-toastify';

export default function VerifyMobile() {
  const [otp, setOtp] = useState('');
  const user = useSelector(state => state.auth.user);

  const handleVerify = async () => {
    try {
      await api.post('/auth/verify-mobile', { userId: user.id, otp });
      toast.success('Mobile verified!');
    } catch (err) {
      toast.error(err.message || 'Verification failed');
    }
  };

  return (
    <div>
      <h2>Verify Mobile</h2>
      <input value={otp} onChange={e => setOtp(e.target.value)} placeholder="Enter OTP" />
      <button onClick={handleVerify}>Verify</button>
    </div>
  );
}