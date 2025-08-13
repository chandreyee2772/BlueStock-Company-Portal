import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { useRegisterCompany } from '../api/companyHooks';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import ImageUploader from '../components/ImageUploader';

const steps = ['Basic Info', 'Address', 'Social Links', 'Logo & Banner', 'Review'];

export default function CompanyRegister() {
  const [step, setStep] = useState(0);
  const methods = useForm();
  const { mutateAsync } = useRegisterCompany();
  const user = useSelector(state => state.auth.user);

  const onSubmit = async (data) => {
    try {
      await mutateAsync({ ...data, owner_id: user.id });
      toast.success('Company registered!');
      setStep(0);
      methods.reset();
    } catch (err) {
      toast.error(err.message || 'Registration failed');
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <h2>{steps[step]}</h2>
        {step === 0 && (
          <>
            <input {...methods.register('company_name')} placeholder="Company Name" required />
            <input {...methods.register('industry')} placeholder="Industry" required />
            <input {...methods.register('founded_date')} type="date" placeholder="Founded Date" />
            <textarea {...methods.register('description')} placeholder="Description" />
          </>
        )}
        {step === 1 && (
          <>
            <input {...methods.register('address')} placeholder="Address" required />
            <input {...methods.register('city')} placeholder="City" required />
            <input {...methods.register('state')} placeholder="State" required />
            <input {...methods.register('country')} placeholder="Country" required />
            <input {...methods.register('postal_code')} placeholder="Postal Code" required />
            <input {...methods.register('website')} placeholder="Website" />
          </>
        )}
        {step === 2 && (
          <>
            <input {...methods.register('social_links.facebook')} placeholder="Facebook URL" />
            <input {...methods.register('social_links.twitter')} placeholder="Twitter URL" />
            <input {...methods.register('social_links.instagram')} placeholder="Instagram URL" />
            <input {...methods.register('social_links.youtube')} placeholder="YouTube URL" />
          </>
        )}
        {step === 3 && (
          <>
            <ImageUploader field="logo_url" label="Company Logo" />
            <ImageUploader field="banner_url" label="Company Banner" />
          </>
        )}
        {step === 4 && (
          <>
            <pre>{JSON.stringify(methods.getValues(), null, 2)}</pre>
            <button type="submit">Submit</button>
          </>
        )}
        <div style={{ marginTop: 24 }}>
          {step > 0 && <button type="button" onClick={() => setStep(step - 1)}>Back</button>}
          {step < steps.length - 1 && <button type="button" onClick={() => setStep(step + 1)}>Next</button>}
        </div>
      </form>
    </FormProvider>
  );
}