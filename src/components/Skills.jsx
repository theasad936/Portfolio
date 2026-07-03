import React from 'react';
import skills from '../data/skills';

const Skills = () => {
  return (
    <section id="skills" className="py-16">
      <div className="section-padding">
        <h3 className="text-sm text-slate-400 uppercase">Core Expertise</h3>
        <h2 className="text-2xl font-bold mt-2">Skills & Technologies</h2>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {skills.map((s) => (
            <div key={s} className="glass p-4 rounded-lg text-center">
              <div className="font-semibold">{s}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
