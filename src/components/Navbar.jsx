import React, { useState, useEffect } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = ['Home', 'Services', 'Skills', 'Projects', 'About', 'Contact'];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 top-4 ${scrolled ? 'backdrop-blur-md' : ''}`}
    >
      <div className="section-padding">
        <div className="flex items-center justify-between"> 
          <div className="flex items-center gap-4">
            <div className="glass p-2 rounded-md flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary shadow-md flex items-center justify-center text-black font-bold">AI</div>
              <div>
                <div className="text-sm font-semibold" style={{fontFamily:'"Space Grotesk"'}}>Automate & Scale</div>
                <div className="text-xs text-muted-foreground">AI Automation Agency</div>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            {navItems.map((item) => (
              <ScrollLink
                key={item}
                to={item.toLowerCase()}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                className="cursor-pointer text-sm text-slate-200/90 hover:text-white"
                activeClass="text-white"
              >
                {item}
              </ScrollLink>
            ))}
            <a href="#contact" className="ml-4 px-4 py-2 bg-gradient-to-r from-primary to-secondary rounded-md text-black font-medium">Book Call</a>
          </nav>

          <div className="md:hidden">
            <button
              onClick={() => setOpen((s) => !s)}
              className="p-2 glass rounded-md"
              aria-controls="mobile-menu"
              aria-expanded={open}
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" role="navigation" aria-label="Mobile Navigation" className="mt-4 md:hidden section-padding">
          <div className="glass p-4 rounded-lg">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <ScrollLink key={item} to={item.toLowerCase()} spy smooth offset={-80} duration={500} onClick={() => setOpen(false)} className="cursor-pointer">
                  {item}
                </ScrollLink>
              ))}
            </div>
          </div>
        </div>
      )}
    </motion.header>
  );
};

export default Navbar;
