import { useState, useEffect } from 'react';

const COMPONENTS = ['aboutMe', 'address', 'birthdate'];

export default function Admin() {
  const [step2, setStep2] = useState(['aboutMe']);
  const [step3, setStep3] = useState(['address', 'birthdate']);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetch('/api/config').then(r => r.json()).then(c => {
      setStep2(c.step2 || []);
      setStep3(c.step3 || []);
    });
  }, []);

  function toggle(comp, step, setStep, otherStep) {
    // If removing, ensure at least one remains
    if (step.includes(comp) && step.length === 1) return;
    if (step.includes(comp)) setStep(step.filter(f => f !== comp));
    else setStep([...step, comp]);
  }

  async function saveConfig() {
    if (step2.length === 0 || step3.length === 0) {
      setMsg("Each step must have at least one component");
      return;
    }
    await fetch('/api/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ step2, step3 })
    });
    setMsg("Saved!");
  }

  return (
    <div style={{ maxWidth: 480, margin: "40px auto", border: '1px solid #ddd', padding: 24, borderRadius: 12 }}>
      <h2>Admin: Configure Onboarding Flow</h2>
      <div>
        <h4>Step 2 Fields</h4>
        {COMPONENTS.map(c => (
          <label key={c} style={{ display: 'block', marginBottom: 4 }}>
            <input
              type="checkbox"
              checked={step2.includes(c)}
              onChange={() => toggle(c, step2, setStep2)}
            /> {c}
          </label>
        ))}
      </div>
      <div>
        <h4>Step 3 Fields</h4>
        {COMPONENTS.map(c => (
          <label key={c} style={{ display: 'block', marginBottom: 4 }}>
            <input
              type="checkbox"
              checked={step3.includes(c)}
              onChange={() => toggle(c, step3, setStep3)}
            /> {c}
          </label>
        ))}
      </div>
      <button onClick={saveConfig} style={{ marginTop: 16 }}>Save</button>
      {msg && <div style={{ marginTop: 8, color: 'green' }}>{msg}</div>}
    </div>
  );
}
