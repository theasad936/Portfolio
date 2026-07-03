import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div
      style={{ left: pos.x, top: pos.y }}
      className="pointer-events-none fixed z-50 w-6 h-6 rounded-full bg-white/10 border border-white/10 transform -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    />
  );
};

export default CustomCursor;
