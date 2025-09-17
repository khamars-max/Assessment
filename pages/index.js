import { useState, useEffect } from 'react';

const COMPONENTS = {
  aboutMe: {
    label: "About Me",
    render: (value, setValue) => (
      <textarea
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="Tell us about yourself"
        rows={4}
        style={{ width: '100%' }}
      />
    )
  },
  address: {
    label: "Address",
    render: (value, setValue) => (
      <div>
        <input placeholder="Street" value={value.street} onChange={e => setValue({ ...value, street: e.target.value })} /><br/>
        <input placeholder="City" value={value.city} onChange={e => setValue({ ...value, city: e.target.value })} /><br/>
        <input placeholder="State" value={value.state} onChange={e => setValue({ ...value, state: e.target.value })} /><br/>
        <input placeholder="ZIP" value={value.zip} onChange={e => setValue({ ...value, zip: e.target.value })} />
      </div>
    )
  },
  birthdate: {
    label: "Birthdate",
    render: (value, setValue) => (
      <input type="date" value={value || ''} onChange={e => setValue(e.target.value)} />
    )
  }
};

export default function Home() {
  const [config, setConfig] = useState({ step2: ['aboutMe'], step3: ['address', 'birthdate'] });
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [aboutMe, setAboutMe] = useState('');
  const [address, setAddress] = useState({ street: '', city: '', state: '', zip: '' });
  const [birthdate, setBirthdate] = useState('');
  const [loading, setLoading] = useState(false);

  // Load config from backend
  useEffect(() => {
    fetch('/api/config').then(r => r.json()).then(setConfig);
  }, []);

  // Resume onboarding if user in progress
  useEffect(() => {
    const lastEmail = window.localStorage.getItem('onboard_email');
    if (lastEmail) {
      fetch('/api/users').then(r => r.json()).then(users => {
        const u = users.find(u => u.email === lastEmail);
        if (u) {
          setStep(u.onboardingStep || 1);
          setEmail(u.email);
          setAboutMe(u.aboutMe || '');
          setAddress(u.address || { street: '', city: '', state: '', zip: '' });
          setBirthdate(u.birthdate ? u.birthdate.substring(0, 10) : '');
        }
      });
    }
  }, []);

  // Save progress
  async function handleNext() {
    setLoading(true);
    if (step === 1) {
      await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, onboardingStep: 2 }),
      });
      window.localStorage.setItem('onboard_email', email);
      setStep(2);
    } else if (step === 2) {
      const body = { email, onboardingStep: 3 };
      if (config.step2.includes('aboutMe')) body.aboutMe = aboutMe;
      if (config.step2.includes('address')) body.address = address;
      if (config.step2.includes('birthdate')) body.birthdate = birthdate;
      await fetch('/api/users', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      setStep(3);
    } else if (step === 3) {
      const body = { email, onboardingStep: 4 };
      if (config.step3.includes('aboutMe')) body.aboutMe = aboutMe;
      if (config.step3.includes('address')) body.address = address;
      if (config.step3.includes('birthdate')) body.birthdate = birthdate;
      await fetch('/api/users', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      window.localStorage.removeItem('onboard_email');
      alert('Onboarding Complete!');
      setStep(1);
      setEmail('');
      setPassword('');
      setAboutMe('');
      setAddress({ street: '', city: '', state: '', zip: '' });
      setBirthdate('');
    }
    setLoading(false);
  }

  // Render fields for step
  function renderFields(fields) {
    return fields.map(f => (
      <div key={f} style={{ marginBottom: 16 }}>
        <label>{COMPONENTS[f].label}:<br />
          {COMPONENTS[f].render(
            f === 'aboutMe' ? aboutMe : f === 'address' ? address : birthdate,
            f === 'aboutMe' ? setAboutMe : f === 'address' ? setAddress : setBirthdate
          )}
        </label>
      </div>
    ));
  }

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", border: '1px solid #ddd', padding: 24, borderRadius: 12 }}>
      <h2>User Onboarding</h2>
      <div style={{ marginBottom: 20 }}>
        Step {step} of 3
      </div>
      {step === 1 && (
        <>
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', marginBottom: 8 }} />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', marginBottom: 16 }} />
          <button disabled={loading || !email || !password} onClick={handleNext}>Next</button>
        </>
      )}
      {step === 2 && (
        <>
          {renderFields(config.step2)}
          <button disabled={loading} onClick={handleNext}>Next</button>
        </>
      )}
      {step === 3 && (
        <>
          {renderFields(config.step3)}
          <button disabled={loading} onClick={handleNext}>Submit</button>
        </>
      )}
    </div>
  );
}
