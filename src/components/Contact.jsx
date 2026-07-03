import React, { useState } from 'react';
import { FaWhatsapp, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const [state, setState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => setState({ ...state, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with API call in production. Show accessible success message.
    setStatus('Thanks — your message was received. I will reach out within 24 hours.');
    setState({ name: '', email: '', message: '' });
    setTimeout(() => setStatus(''), 8000);
  };

  return (
    <section id="contact" className="py-16">
      <div className="section-padding">
        <h3 className="text-sm text-slate-400 uppercase">Contact</h3>
        <h2 className="text-2xl font-bold mt-2">Start Your Automation Project</h2>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <form onSubmit={handleSubmit} className="glass p-6 rounded-xl" role="form" aria-labelledby="contact-heading">
            <label className="block text-sm text-slate-300">Name</label>
            <input required name="name" value={state.name} onChange={handleChange} className="w-full mt-2 p-3 rounded-md bg-transparent border border-white/6" />

            <label className="block text-sm text-slate-300 mt-4">Email</label>
            <input required name="email" value={state.email} onChange={handleChange} className="w-full mt-2 p-3 rounded-md bg-transparent border border-white/6" />

            <label className="block text-sm text-slate-300 mt-4">Message</label>
            <textarea required name="message" value={state.message} onChange={handleChange} rows={6} className="w-full mt-2 p-3 rounded-md bg-transparent border border-white/6" />

            <button type="submit" className="mt-4 px-4 py-3 bg-gradient-to-r from-primary to-secondary text-black rounded-md">Send Message</button>
            {status && (
              <div className="mt-3 text-sm text-green-300" role="status" aria-live="polite">{status}</div>
            )}
          </form>

          <div className="glass p-6 rounded-xl">
            <h4 className="font-semibold">Contact Details</h4>
            <p className="mt-2 text-slate-300">Email: muhammadumeir238@gmail.com</p>
            <p className="mt-2 text-slate-300">Email: mu41260@gmail.com</p>
            <p className="mt-2 text-slate-300">Phone: +92 315-490-3848</p>
            <p className="text-slate-300">Location: Remote — Worldwide</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="https://wa.me/923154903848" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-sm text-emerald-300">
                <FaWhatsapp /> WhatsApp
              </a>
              <a href="https://www.linkedin.com/in/muhammad-umair-5a21ab220?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-2 text-sm text-sky-300">
                <FaLinkedin /> LinkedIn
              </a>
            </div>

            <div className="mt-6">
              <h5 className="text-sm font-semibold">Discovery Calls</h5>
              <p className="text-sm text-slate-300">30–60 minute discovery calls to uncover scope and ROI.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
