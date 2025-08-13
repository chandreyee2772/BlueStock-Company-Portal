import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';

export const fetchCompany = createAsyncThunk('company/fetch', async () => {
  const res = await api.get('/company/profile');
  return res.data.company;
});

export const registerCompany = createAsyncThunk('company/register', async (payload) => {
  const res = await api.post('/company/register', payload);
  return res.data.company;
});

const companySlice = createSlice({
  name: 'company',
  initialState: { profile: null, loading: false, error: null },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchCompany.fulfilled, (state, action) => {
        state.profile = action.payload;
      })
      .addCase(registerCompany.fulfilled, (state, action) => {
        state.profile = action.payload;
      });
  }
});

export default companySlice.reducer;