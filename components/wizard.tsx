import { useState, useEffect } from 'react';
import StepForm from './StepForm';
import type { WizardConfig } from '../lib/types';

type WizardProps = { config: WizardConfig };

export default function Wizard({ config }: WizardProps) {

  const [step,       setStep]       = useState(1);
  const [formData,   setFormData]   = useState<Record<string, any>>({});
  const [ready,      setReady]      = useState(false);         
useEffect(() => {
    const raw = localStorage.getItem('zealthy-progress');
    if (!raw) return setReady(true);         
    try {
      const saved = JSON.parse(raw);
      const ok    = window.confirm('Resume your previous signup?');

      if (ok && saved.step) {
        setStep(saved.step);
        setFormData(saved.formData ?? {});
      } else {
        localStorage.removeItem('zealthy-progress'); 
      }
    } catch {
      localStorage.removeItem('zealthy-progress');  
    } finally {
      setReady(true);
    }
  }, []);


  const handleNext = async (part: Record<string, unknown>) => {
    const nextData = { ...formData, ...part };
    setFormData(nextData);

    await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...nextData, onboardingStep: step + 1 }),
    });

    localStorage.setItem(
      'zealthy-progress',
      JSON.stringify({ step: step + 1, formData: nextData }),
    );

    setStep(step + 1);
  };

  
  if (!ready) return null;                         

  return (
    <div className="max-w-lg mx-auto p-6 border rounded-xl">
      <h1 className="text-xl font-bold mb-4">User Onboarding</h1>
      <p className="mb-4">Step {step} of 3</p>

      {step === 1 ? (
        <FormStepOne onNext={handleNext} />
      ) : (
        <StepForm
          step={step as 2 | 3}
          config={config}
          onNext={handleNext}
          formData={formData}
        />
      )}
    </div>
  );
}


function FormStepOne({ onNext }: { onNext: (d: any) => void }) {
  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        const { email, password } = e.currentTarget;
        onNext({ email: email.value, password: password.value });
      }}
      className="space-y-3"
    >
      <input required name="email"    placeholder="Email"    className="w-full border p-2 rounded" />
      <input required name="password" placeholder="Password" className="w-full border p-2 rounded" />

      <button type="submit" className="px-4 py-2 bg-black text-white rounded">
        Next
      </button>
    </form>
  );
}
 
