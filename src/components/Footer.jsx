import React from 'react';
import { FaWhatsapp, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="section-padding flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="text-sm text-slate-400">© {new Date().getFullYear()} Automate & Scale — AI Automation Agency</div>
        <div className="flex items-center gap-3">
          <a href="https://wa.me/923154903848" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-200 transition hover:text-emerald-400">
            <FaWhatsapp size={18} />
          </a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-200 transition hover:text-sky-400">
            <FaLinkedin size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
