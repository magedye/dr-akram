import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Phone } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../translations';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const Header = () => {
  const { language, setLanguage, isRtl } = useLanguage();
  const t = translations[language];
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: t.nav.home, href: '/' },
    { name: t.nav.about, href: '/about' },
    { name: t.nav.specialties, href: '/specialties' },
    { name: t.nav.affiliations, href: '/affiliations' },
    { name: t.nav.contact, href: '/contact' },
  ];

  return (
    <header className={cn('glass-header frosted-glass', isScrolled ? 'py-3 shadow-sm' : 'py-5')}>
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gold rounded-xl flex items-center justify-center text-black font-bold text-xl group-hover:scale-110 transition-transform">
            {isRtl ? 'أ' : 'A'}
          </div>
          <div className="flex flex-col">
            <span className={cn('font-bold tracking-tight text-xl text-white')}>
              {t.home.heroTitle}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-gold font-semibold">
              {isRtl ? 'استشاري أول جراحة وزراعة الكلى' : 'Senior Consultant Urologist'}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-gold whitespace-nowrap',
                location.pathname === item.href ? 'text-gold underline underline-offset-4 decoration-2' : 'text-gray-300'
              )}
            >
              {item.name}
            </Link>
          ))}
          
          <div className="h-6 w-px bg-white/10 mx-1 lg:mx-2" />
          
          {/* Language Switch Pill */}
          <div className="language-pill shrink-0">
            <button
              onClick={() => setLanguage('ar')}
              className={cn(
                'px-3 lg:px-4 py-1.5 rounded-full text-[10px] lg:text-xs font-bold transition-all',
                language === 'ar' ? 'bg-gold text-black shadow-sm' : 'text-gray-400 hover:text-gold'
              )}
            >
              AR
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={cn(
                'px-3 lg:px-4 py-1.5 rounded-full text-[10px] lg:text-xs font-bold transition-all',
                language === 'en' ? 'bg-gold text-black shadow-sm' : 'text-gray-400 hover:text-gold'
              )}
            >
              EN
            </button>
          </div>

          {/* CTA */}
          <Link
            to="/contact"
            className="bg-gold hover:bg-gold/90 text-black px-4 lg:px-6 py-2.5 rounded-full text-xs lg:text-sm font-semibold transition-all shadow-md hover:shadow-lg flex items-center gap-2 shrink-0"
          >
            <Phone className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">{t.home.ctaPrimary}</span>
            <span className="lg:hidden">{isRtl ? 'اتصل' : 'Call'}</span>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-gold transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-gold/10 shadow-2xl z-[100]"
          >
            <div className="container-custom py-8 flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    'text-lg font-semibold py-3 border-b border-white/5 flex justify-between items-center',
                    location.pathname === item.href ? 'text-gold' : 'text-gray-300'
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex justify-between items-center py-3 border-b border-white/5">
                <span className="text-gray-400 text-sm font-medium">{isRtl ? 'اللغة' : 'Language'}</span>
                <div className="flex gap-2">
                   <button onClick={() => setLanguage('ar')} className={cn("px-4 py-1.5 rounded-lg font-bold text-xs", language === 'ar' ? "bg-gold text-black" : "text-gray-400")}>AR</button>
                   <button onClick={() => setLanguage('en')} className={cn("px-4 py-1.5 rounded-lg font-bold text-xs", language === 'en' ? "bg-gold text-black" : "text-gray-400")}>EN</button>
                </div>
              </div>
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-gold text-black text-center py-4 rounded-xl font-bold mt-4 shadow-lg active:scale-[0.98] transition-transform"
              >
                {t.home.ctaPrimary}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
