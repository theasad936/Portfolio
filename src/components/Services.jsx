import React from 'react';
import services from '../data/services';

const Services = () => {
  return (
    <section id="services" className="py-16">
      <div className="section-padding">
        <h3 className="text-sm text-slate-400 uppercase">Services</h3>
        <h2 className="text-2xl font-bold mt-2">Expert Services for Growth & Automation</h2>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s) => (
            <div key={s.id} className="glass p-6 rounded-xl">
              <h4 className="text-lg font-semibold">{s.title}</h4>
              <p className="text-slate-300 mt-2">{s.summary}</p>
              <ul className="mt-3 text-sm text-slate-300 list-disc list-inside">
                {s.bullets.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
