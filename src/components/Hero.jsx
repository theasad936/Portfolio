import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Sparkles } from 'lucide-react';

const PortraitFrame = () => {
  return (
    <div className="relative w-full max-w-md rounded-[2rem] border border-white/10 bg-slate-950/60 p-3 shadow-[0_25px_80px_rgba(59,130,246,0.18)]">
      <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/20 via-transparent to-secondary/20" />
      <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-4">
        <div className="flex items-center justify-between text-sm text-slate-300">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Featured Lead</span>
          <span className="flex items-center gap-1 text-emerald-300"><BadgeCheck size={16} /> Verified</span>
        </div>

        <div className="mt-5 flex min-h-[320px] items-center justify-center overflow-hidden rounded-[1.25rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.14),_transparent_60%)]">
          <img
            src="/Umair.jpeg"
            alt="Boss portrait"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(6,182,212,0.16),_transparent_30%)]" />
      <div className="section-padding grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm text-slate-200">
            <Sparkles size={14} className="text-primary" /> Premium automation for fast-moving brands
          </motion.div>

          <motion.h1 initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.15}} className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl" style={{fontFamily:'"Space Grotesk"'}}>
            <span className="gradient-text">Automate.</span> Scale. Grow.
          </motion.h1>

          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="mt-4 max-w-xl text-lg text-slate-300">
            Muhammad Umair is a GoHighLevel Expert, AI Automation Specialist, and CRM Solutions Architect with 4 years of experience working across different agencies. He helps businesses build smarter CRM systems, AI agents, workflows, and funnels that increase efficiency and conversions.
          </motion.p>

          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.25}} className="mt-6 flex flex-wrap gap-4">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-3 font-medium text-black transition-transform hover:scale-[1.02]">Book a Discovery Call <ArrowRight size={16} /></a>
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-slate-200">View Projects</a>
          </motion.div>

          <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.3}} className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="glass rounded-2xl p-4">
              <div className="text-sm text-slate-300">Active Pipelines</div>
              <div className="mt-1 text-2xl font-semibold">14</div>
            </div>
            <div className="glass rounded-2xl p-4">
              <div className="text-sm text-slate-300">Revenue Lift</div>
              <div className="mt-1 text-2xl font-semibold">+24% MoM</div>
            </div>
          </motion.div>
        </div>

        <motion.div initial={{x:30,opacity:0}} animate={{x:0,opacity:1}} transition={{delay:0.25}} className="flex justify-center lg:justify-end">
          <PortraitFrame />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
