import React from 'react';
import { Zap, Users, Mail, Calendar, CheckCircle } from 'lucide-react';

const steps = [
  { icon: <Users />, title: 'Lead', desc: 'Capture leads from funnels and ads' },
  { icon: <Zap />, title: 'AI Qualification', desc: 'AI agents pre-qualify and score leads' },
  { icon: <Mail />, title: 'CRM', desc: 'Organize leads into pipelines' },
  { icon: <Calendar />, title: 'Booking', desc: 'Automated appointment booking & reminders' },
  { icon: <CheckCircle />, title: 'Closed Deal', desc: 'Payments and onboarding flows' }
];

const Workflow = () => {
  return (
    <section id="workflow" className="py-16">
      <div className="section-padding">
        <h3 className="text-sm text-slate-400 uppercase">Automation Workflow</h3>
        <h2 className="text-2xl font-bold mt-2">Lead → AI Qualification → CRM → Booking → Closed Deal</h2>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-5 gap-6">
          {steps.map((s, i) => (
            <div key={s.title} className="glass p-4 rounded-lg text-center">
              <div className="mx-auto w-12 h-12 rounded-md bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-3 text-black">{s.icon}</div>
              <div className="font-semibold">{s.title}</div>
              <div className="text-sm text-slate-300 mt-2">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
