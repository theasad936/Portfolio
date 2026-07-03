import React, { useState, useEffect } from 'react';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    visible && (
      <button
        onClick={() => window.scrollTo({top:0, behavior:'smooth'})}
        className="fixed right-6 bottom-6 p-3 glass rounded-full"
        aria-label="Scroll back to top"
      >
        ↑
      </button>
    )
  );
};

export default BackToTop;
