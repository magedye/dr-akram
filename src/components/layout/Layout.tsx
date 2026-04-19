import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { useLanguage } from '../../context/LanguageContext';
import { motion } from 'motion/react';
import { useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { isRtl } = useLanguage();
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-medical-blue/20">
      <Header />
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex-grow pt-24"
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
};
