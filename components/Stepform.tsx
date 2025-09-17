import type { StepFormProps, StepKey} from '../lib/types';

export default function StepForm({
  step,
  config,
  onNext,
  formData,
}: StepFormProps) {
  const key = `step${step}` as StepKey;
  const comps = config[`step${step}`] ?? [];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const out: Record<string, unknown> = {};

    if (comps.includes('aboutMe')) out.aboutMe = fd.get('aboutMe');

    if (comps.includes('address')) {
      out.address = {
        street: fd.get('street'),
        city: fd.get('city'),
        state: fd.get('state'),
        zip: fd.get('zip'),
      };
    }

    if (comps.includes('birthdate')) out.birthdate = fd.get('birthdate');

    onNext(out);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
        {comps.includes('aboutMe') && (
        <textarea
          name="aboutMe"
          placeholder="About Me"
          className="w-full border p-2 rounded"
          defaultValue={formData.aboutMe ?? ''}
        />
      )}

      {comps.includes('address') && (
        <div className="space-y-2">
          <input
            name="street"
            placeholder="Street"
            className="w-full border p-2 rounded"
            defaultValue={formData.address?.street ?? ''}
          />
          <input
            name="city"
            placeholder="City"
            className="w-full border p-2 rounded"
            defaultValue={formData.address?.city ?? ''}
          />
          <input
            name="state"
            placeholder="State"
            className="w-full border p-2 rounded"
            defaultValue={formData.address?.state ?? ''}
          />
          <input
            name="zip"
            placeholder="ZIP"
            className="w-full border p-2 rounded"
            defaultValue={formData.address?.zip ?? ''}
          />
        </div>
      )}

      {comps.includes('birthdate') && (
        <input
          type="date"
          name="birthdate"
          className="w-full border p-2 rounded"
          defaultValue={formData.birthdate ?? ''}
        />
      )}

      <button type="submit" className="px-4 py-2 bg-black text-white rounded">
        {step === 3 ? 'Finish' : 'Next'}
      </button>
    </form>
  );
}

