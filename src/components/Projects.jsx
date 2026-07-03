import React from 'react';
import projects from '../data/projects';

const Projects = () => {
  return (
    <section id="projects" className="py-16">
      <div className="section-padding">
        <h3 className="text-sm text-slate-400 uppercase">Featured Work</h3>
        <h2 className="text-2xl font-bold mt-2">Projects that Improved Business Outcomes</h2>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6" role="list">
          {projects.map((p) => (
            <div key={p.id} className="glass p-5 rounded-xl" role="listitem" aria-labelledby={`project-${p.id}`}>
              <div className="mb-4 h-36 overflow-hidden rounded-md" role="img" aria-label={`${p.title} screenshot`}>
                <img
                  src={`/images/project-${p.id}.jpg`}
                  alt={p.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <h4 className="text-lg font-semibold">{p.title}</h4>
              <div id={`project-${p.id}`} className="sr-only">{p.title}</div>
              <div className="text-sm text-slate-300 mt-2"><strong>Problem:</strong> {p.problem}</div>
              <div className="text-sm text-slate-300 mt-2"><strong>Solution:</strong> {p.solution}</div>
              <div className="text-sm text-slate-300 mt-2"><strong>Tech:</strong> {p.tech.join(', ')}</div>
              <div className="text-sm text-slate-300 mt-2"><strong>Impact:</strong> {p.impact}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
