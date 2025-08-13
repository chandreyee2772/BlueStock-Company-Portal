import React from 'react';
import { useForm } from 'react-hook-form';
import { useCompanyProfile, useRegisterCompany } from '../api/companyHooks';
import { toast } from 'react-toastify';

export default function EditCompanyProfile() {
  const { data: company } = useCompanyProfile();
  const { register, handleSubmit, setValue } = useForm({ defaultValues: company });
  const { mutateAsync } = useRegisterCompany();

  const onSubmit = async (data) => {
    try {
      await mutateAsync(data);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.message || 'Update failed');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('company_name')} placeholder="Company Name" required />
      <input {...register('industry')} placeholder="Industry" required />
      <input {...register('website')} placeholder="Website" />
      <textarea {...register('description')} placeholder="Description" />
      <button type="submit">Save Changes</button>
    </form>
  );
}