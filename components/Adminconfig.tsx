import { useState, useEffect } from "react";
import type { StepKey } from '../lib/types';   

const COMPONENTS = ["aboutMe", "address", "birthdate"] as const;
const STEPS: StepKey[] = ['step2', 'step3'];   

type ConfigState = Record<StepKey, string[]>;

export default function AdminConfig() {
  const [config, setConfig] = useState<ConfigState>({
    step2: ["aboutMe"],
    step3: ["address"],
  });
    useEffect(() => {
    fetch('/api/config')
      .then(res => res.json())
      .then((data: Partial<ConfigState>) =>
        setConfig(prev => ({ ...prev, ...data })),
      )
      .catch(() => {});  
  }, []);

  
  const handleSave = async () => {
    await fetch('/api/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(config),
    });
    alert('Config saved!');
  };

  
  const toggle = (step: StepKey, comp: string) => {
    setConfig(prev => {
      const already = prev[step].includes(comp);
      const nextList = already
        ? prev[step].filter(c => c !== comp)
        : [...prev[step], comp];

      return { ...prev, [step]: nextList };
    });
  };


  return (
    <div className="max-w-lg mx-auto p-6 border rounded-xl space-y-4">
      <h1 className="text-xl font-bold">Admin Config</h1>

      {STEPS.map(step => (
        <div key={step}>
          <h2 className="font-semibold">{step.toUpperCase()}</h2>

          {COMPONENTS.map(c => (
            <label key={c} className="block cursor-pointer select-none">
              <input
                type="checkbox"
                className="mr-2"
                checked={config[step].includes(c)}
                onChange={() => toggle(step, c)}
              />
              {c}
            </label>
          ))}
        </div>
      ))}

      <button
        onClick={handleSave}
        className="px-4 py-2 bg-black text-white rounded"
      >
        Save
      </button>
    </div>
  );
}


