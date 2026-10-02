import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import React, { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingWhatsApp from '../FloatingWhatsApp';
import ChatbotWidget from '../ChatbotWidget';
import ScrollToTopButton from '../ScrollToTopButton';
import { ErrorBoundary } from '../ErrorBoundary';

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-slate-50 relative">
      <Navbar />
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="flex-grow flex flex-col"
      >
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </motion.main>
      <Footer />
      <FloatingWhatsApp />
      <ChatbotWidget />
      <ScrollToTopButton />
    </div>
  );
}
