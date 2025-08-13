import { useQuery, useMutation } from '@tanstack/react-query';
import api from './api';

export function useCompanyProfile() {
  return useQuery(['companyProfile'], async () => {
    const res = await api.get('/company/profile');
    return res.data.company;
  });
}

export function useRegisterCompany() {
  return useMutation(async (payload) => {
    const res = await api.post('/company/register', payload);
    return res.data.company;
  });
}