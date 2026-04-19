import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../translations';
import { cn } from '../../lib/utils';

export const Footer = () => {
  const { language, isRtl } = useLanguage();
  const t = translations[language];

  const quickLinks = [
    { name: t.nav.home, href: '/' },
    { name: t.nav.about, href: '/about' },
    { name: t.nav.specialties, href: '/specialties' },
    { name: t.nav.affiliations, href: '/affiliations' },
    { name: t.nav.contact, href: '/contact' },
  ];

  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center text-black font-bold">
                {isRtl ? 'أ' : 'A'}
              </div>
              <span className="font-bold text-lg text-white">{t.home.heroTitle}</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              {t.home.heroSubtitle}
            </p>
            <div className="flex gap-4">
              {[Twitter, Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 border border-white/10 rounded-full flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-6">{t.footer.links}</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-gray-500 hover:text-gold transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialities Preview */}
          <div>
            <h4 className="font-bold text-white mb-6">{t.nav.specialties}</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/specialties" className="hover:text-gold transition-colors">{isRtl ? 'زراعة الكلى' : 'Kidney Transplantation'}</Link></li>
              <li><Link to="/specialties" className="hover:text-gold transition-colors">{isRtl ? 'جراحة المسالك البولية' : 'Urology Surgery'}</Link></li>
              <li><Link to="/specialties" className="hover:text-gold transition-colors">{isRtl ? 'علاج حصوات الكلى' : 'Kidney Stone Treatment'}</Link></li>
              <li><Link to="/specialties" className="hover:text-gold transition-colors">{isRtl ? 'جراحة المناظير' : 'Laparoscopic Surgery'}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-white mb-6">{t.nav.contact}</h4>
            <ul className="space-y-5">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0" />
                <span className="text-sm text-gray-400">{t.contact.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <span className="text-sm text-gray-400 font-sans" dir="ltr">{t.contact.phone}</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <span className="text-sm text-gray-400">info@dr-akram.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            {t.footer.rights}
          </p>
          <div className="flex gap-6 text-xs text-gray-400">
            <a href="#" className="hover:text-gold transition-colors">{isRtl ? 'سياسة الخصوصية' : 'Privacy Policy'}</a>
            <a href="#" className="hover:text-gold transition-colors">{isRtl ? 'شروط الخدمة' : 'Terms of Service'}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
