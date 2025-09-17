export type StepKey = 'step2' | 'step3';
export type WizardConfig = {
  step2: string[];
  step3: string[];
};

export interface StepFormProps {
  step: 2 | 3;
  config: WizardConfig;
  onNext: (data: Record<string, unknown>) => void;
  formData: Record<string, any>;
}

export interface User {
  _id: string;
  email: string;
  aboutMe?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
  };
  birthdate?: string;          
}
