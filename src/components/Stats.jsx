import React from 'react';

const stats = [
  { label: 'Automations Delivered', value: 128 },
  { label: 'Avg. Conversion Lift', value: 24 },
  { label: 'Clients Scaled', value: 42 }
];

const Stats = () => {
  return (
    <section id="stats" className="py-12">
      <div className="section-padding">
        <div className="glass p-6 rounded-xl flex flex-col md:flex-row gap-6 items-center justify-between">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-bold">
                {s.value}
                {s.label.includes('Conversion') ? '%' : ''}
              </div>
              <div className="text-sm text-slate-300 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
