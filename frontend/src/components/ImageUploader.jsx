import React, { useRef } from 'react';
import api from '../api/api';
import { useFormContext } from 'react-hook-form';

export default function ImageUploader({ field, label }) {
  const inputRef = useRef();
  const { setValue, watch } = useFormContext();
  const url = watch(field);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append(field.includes('logo') ? 'logo' : 'banner', file);
    const endpoint = field.includes('logo') ? '/company/upload-logo' : '/company/upload-banner';
    const res = await api.post(endpoint, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    setValue(field, res.data.url);
  };

  return (
    <div>
      <label>{label}</label>
      <input type="file" ref={inputRef} onChange={handleUpload} />
      {url && <img src={url} alt={label} style={{ width: 120, marginTop: 8 }} />}
    </div>
  );
}