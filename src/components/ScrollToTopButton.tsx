import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.7, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 15 }}
          transition={{ type: "spring", stiffness: 280, damping: 22 }}
          onClick={scrollToTop}
          /* Shifted up on mobile (bottom-24 left-4) so it never blocks content, and bottom-8 left-8 on desktop */
          className="fixed bottom-20 left-4 sm:bottom-8 sm:left-8 bg-slate-900/90 hover:bg-slate-900 text-white p-2.5 sm:p-3.5 rounded-full shadow-lg hover:shadow-xl backdrop-blur-xs border border-white/10 transition-all z-30 flex items-center justify-center cursor-pointer active:scale-95 group"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 text-slate-100 group-hover:-translate-y-0.5 transition-transform" />
          
          {/* Desktop Hover Tooltip */}
          <span className="hidden md:flex absolute left-full ml-3 bg-slate-900 text-white text-xs font-semibold py-1.5 px-3 rounded-xl shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none items-center gap-1">
            Back to top
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
