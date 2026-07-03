import React, { useState } from 'react';

const faqs = [
  { q: 'Do you integrate with existing GoHighLevel accounts?', a: 'Yes — we can work within your account or deploy isolated snapshots for multi-location rollouts.' },
  { q: 'Can you build AI voice agents for booking?', a: 'We design voice IVR + TTS flows that connect to GoHighLevel workflows and calendars.' },
  { q: 'What is the typical project timeline?', a: 'Most automations and funnel builds take 3–6 weeks depending on scope. Larger enterprise rollouts are scoped separately.' }
];

const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="py-16">
      <div className="section-padding">
        <h3 className="text-sm text-slate-400 uppercase">FAQ</h3>
        <h2 className="text-2xl font-bold mt-2">Frequently Asked Questions</h2>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((f, i) => (
            <div key={i} className="glass p-4 rounded-lg">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full text-left">
                <div className="flex justify-between items-center">
                  <div className="font-medium">{f.q}</div>
                  <div className="text-slate-400">{open === i ? '−' : '+'}</div>
                </div>
              </button>
              {open === i && <div className="mt-3 text-slate-300">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
