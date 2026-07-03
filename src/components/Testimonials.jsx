import React from 'react';
import testimonials from '../data/testimonials';

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16">
      <div className="section-padding">
        <h3 className="text-sm text-slate-400 uppercase">Testimonials</h3>
        <h2 className="text-2xl font-bold mt-2">Clients & Outcomes</h2>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="glass p-6 rounded-xl">
              <div className="font-semibold">{t.name} <span className="text-sm text-slate-400">— {t.title}</span></div>
              <div className="text-slate-300 mt-3">“{t.quote}”</div>
              <div className="text-sm text-slate-400 mt-3">{t.impact}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
