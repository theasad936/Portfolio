import React, { useEffect, useState } from 'react';

const ScrollProgress = () => {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (window.scrollY / height) * 100;
      setPct(Math.min(100, Math.max(0, scrolled)));
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed left-0 top-0 h-1 bg-transparent w-full z-50">
      <div className="h-1 bg-gradient-to-r from-primary to-secondary" style={{ width: `${pct}%` }} />
    </div>
  );
};

export default ScrollProgress;
