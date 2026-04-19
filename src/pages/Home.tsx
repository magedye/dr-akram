import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpecialtyCard } from '../components/ui/SpecialtyCard';
import { Stethoscope, Activity, ShieldCheck, Microscope, ArrowRight, UserCheck, CalendarDays, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const Home = () => {
  const { language, isRtl } = useLanguage();
  const t = translations[language];

  const previewSpecialties = [
    {
      title: isRtl ? 'زراعة الكلى' : 'Kidney Transplantation',
      description: isRtl ? 'خبرة واسعة في عمليات زراعة الكلى بأعلى معايير الأمان العالمية.' : 'Extensive experience in kidney transplant procedures with the highest global safety standards.',
      icon: ShieldCheck
    },
    {
      title: isRtl ? 'جراحة المسالك البولية' : 'Urology Surgery',
      description: isRtl ? 'علاج متقدم لمشاكل البروستاتا والمثانة والمسالك البولية.' : 'Advanced treatment for prostate, bladder, and urinary tract issues.',
      icon: Stethoscope
    },
    {
      title: isRtl ? 'جراحة المناظير' : 'Laparoscopic Surgery',
      description: isRtl ? 'استخدام أحدث تقنيات الثقب الصغير لعمليات جراحية أقل إيلاماً وأسرع تعافياً.' : 'Using latest keyhole techniques for less painful surgeries and faster recovery.',
      icon: Microscope
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[94vh] flex items-center pt-16 overflow-hidden hero-gradient">
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/5 -z-10" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10" />

        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: isRtl ? 30 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative z-10"
            >
              <span className="inline-block px-4 py-1.5 bg-gold/10 text-gold rounded-sm text-xs font-bold uppercase tracking-widest mb-6 border border-gold/20">
                {isRtl ? 'استشاري أول معتمد' : 'Senior Board Certified Consultant'}
              </span>
              <h1 className="text-4xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6">
                {t.home.heroTitle} <br />
                <span className="text-gold font-light text-3xl lg:text-5xl block mt-2 drop-shadow-sm">
                  {t.home.heroSubtitle}
                </span>
              </h1>
              <p className="text-lg text-gray-400 mb-10 max-w-xl leading-relaxed">
                {isRtl ? 'تقديم رعاية طبية فائقة المستوى في مجال زراعة الكلى وجراحات المسالك البولية المعقدة بأحدث التقنيات العالمية في صنعاء.' : 'Delivering world-class medical care in kidney transplantation and complex urological surgeries with advanced global technologies in Sana\'a.'}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="bg-gold text-black hover:bg-gold-light px-8 py-4 rounded-md font-bold shadow-xl transition-all flex items-center gap-2">
                  {t.home.ctaPrimary}
                  <ArrowRight className={cn('w-4 h-4', isRtl && 'rotate-180')} />
                </Link>
                <Link to="/specialties" className="border border-gold/30 text-gold px-8 py-4 rounded-md font-bold hover:bg-gold/10 transition-all">
                  {t.nav.specialties}
                </Link>
              </div>
              
              <div className="mt-12 flex gap-10">
                <div>
                  <div className="text-3xl font-bold text-gold mb-1 font-sans">20+</div>
                  <div className="text-sm text-gray-500">{isRtl ? 'سنوات خبرة' : 'Years Experience'}</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gold mb-1 font-sans">5000+</div>
                  <div className="text-sm text-gray-500">{isRtl ? 'عملية ناجحة' : 'Successful Surgeries'}</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative lg:block hidden"
            >
               <div className="absolute inset-0 bg-gold/10 mix-blend-overlay -z-0 rounded-[40px] blur-3xl opacity-30 animate-pulse" />
<div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl aspect-[4/5] border-2 border-gold/30 bg-black-accent transition-all hover:border-gold/50">
                  <img 
                    src="/akram1.jpg" 
                    alt="Dr. Akram" 
                    className="w-full h-full object-cover"
                  />
               </div>
              {/* Floating Badge */}
              <div className={cn('medical-card absolute z-20 p-5 rounded-2xl flex items-center gap-4 bottom-10', isRtl ? '-left-10' : '-right-10')}>
                <div className="w-12 h-12 bg-gold/10 border border-gold/20 text-gold rounded-xl flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-gold leading-tight">
                    {isRtl ? 'حائز على الزمالة الدولية' : 'International Fellow'}
                  </div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Certified Specialist</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-3xl overflow-hidden shadow-lg h-96 border-2 border-gold/20 bg-black">
                    <img 
                      src="/akram2.jpg" 
                      alt="Clinic Photo" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="bg-gold rounded-3xl p-8 text-black h-48 flex flex-col justify-end shadow-lg">
                    <Activity className="w-8 h-8 mb-4 text-black/50" />
                    <h4 className="text-lg font-bold">Latest Technology</h4>
                  </div>
                </div>
                <div className="pt-12 space-y-4">
                  <div className="bg-black-accent border border-white/5 rounded-3xl p-8 shadow-lg h-48 flex flex-col justify-end">
                    <CalendarDays className="w-8 h-8 mb-4 text-gold" />
                    <h4 className="text-lg font-bold text-white">Fast Recovery</h4>
                  </div>
                  <div className="rounded-3xl overflow-hidden shadow-lg h-80 border-2 border-gold/20 bg-black">
                    <img 
                      src="/cover.jpg" 
                      alt="Cover Photo" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeader
                subtitle={isRtl ? 'عن العيادة' : 'Professional Care'}
                title={t.home.introTitle}
              />
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {t.home.introBody}
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  isRtl ? 'تشخيص دقيق باستخدام أحدث تقنيات التصوير' : 'Precise diagnosis using latest imaging tech',
                  isRtl ? 'خطط علاجية مخصصة لكل مريض' : 'Individualized treatment plans for every patient',
                  isRtl ? 'متابعة ما بعد الجراحة على مدار الساعة' : '24/7 post-operative follow-up',
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 items-center text-gray-400">
                    <div className="w-5 h-5 bg-gold/10 rounded-full flex items-center justify-center text-gold">
                      <ShieldCheck className="w-3 h-3" />
                    </div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="text-gold font-bold flex items-center gap-2 group hover:gap-4 transition-all">
                {isRtl ? 'اقرأ السيرة الذاتية الكاملة' : 'Read Full Biography'}
                <ArrowRight className={cn('w-4 h-4', isRtl && 'rotate-180')} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Overview */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle={isRtl ? 'كفاءة طبية' : 'Expertise'}
            title={t.home.specialtiesTitle}
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {previewSpecialties.map((item, index) => (
              <SpecialtyCard
                key={index}
                title={item.title}
                description={item.description}
                Icon={item.icon}
                delay={index * 0.1}
              />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link to="/specialties" className="bg-gold/10 text-gold border border-gold/20 px-10 py-4 rounded-full font-bold hover:bg-gold hover:text-black transition-all shadow-sm">
              {isRtl ? 'مشاهدة كافة التخصصات' : 'View All Specialties'}
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Quote / Banner */}
      <section className="bg-gold py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <div className="container-custom relative z-10 text-center text-black max-w-4xl mx-auto">
          <Award className="w-16 h-16 text-black/30 mx-auto mb-10" />
          <h2 className="text-3xl lg:text-5xl font-bold leading-tight mb-10 italic">
            "{isRtl ? 'مهمتي هي تقديم رعاية طبية شفافة وعالمية المستوى لكل مريض، مع التركيز على النزاهة العلمية والنتائج الإنسانية.' : 'My mission is to deliver transparent, world-class medical care to every patient, focusing on scientific integrity and human outcomes.'}"
          </h2>
          <div className="flex flex-col items-center">
            <span className="font-bold text-xl">{t.home.heroTitle}</span>
            <span className="text-black/70 uppercase tracking-widest text-xs mt-2">{isRtl ? 'استشاري أول جراحة الكلى والمسالك' : 'Senior Consultant Urologist'}</span>
          </div>
        </div>
      </section>
      
      {/* Contact CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="bg-gray-900 rounded-[40px] p-10 lg:p-20 text-white relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-12 shadow-2xl">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 -z-0 translate-x-1/2" />
            <div className="relative z-10 max-w-xl">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">{isRtl ? 'هل لديك أي استفسار طبي؟' : 'Have a Medical Inquiry?'}</h2>
              <p className="text-gray-400 text-lg mb-0">{isRtl ? 'لا تتردد في التواصل معنا لحجز موعد أو للحصول على استشارة طبية متخصصة.' : 'Feel free to reach out to us to book an appointment or for a specialized medical consultation.'}</p>
            </div>
            <div className="relative z-10 shrink-0">
              <Link to="/contact" className="bg-gold text-black hover:bg-gold-light px-10 py-5 rounded-full font-bold transition-all text-lg shadow-xl shadow-gold/20">
                {t.contact.title}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
