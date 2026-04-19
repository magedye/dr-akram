import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Award, BookOpen, GraduationCap, CheckCircle, UserCheck } from 'lucide-react';
import { cn } from '../lib/utils';

export const About = () => {
  const { language, isRtl } = useLanguage();
  const t = translations[language];

  const milestones = [
    {
      year: '1998 - 2004',
      title: isRtl ? 'بكالوريوس الطب والجراحة' : 'Bachelor of Medicine and Surgery',
      desc: isRtl ? 'جامعة الملك سعود' : 'King Saud University'
    },
    {
      year: '2006 - 2011',
      title: isRtl ? 'البورد السعودي للمسالك البولية' : 'Saudi Board of Urology',
      desc: isRtl ? 'الهيئة السعودية للتخصصات الصحية' : 'Saudi Commission for Health Specialties'
    },
    {
      year: '2012 - 2014',
      title: isRtl ? 'زمالة زراعة الكلى والمسالك' : 'Fellowship in Kidney Transplant',
      desc: isRtl ? 'جامعة تورنتو، كندا' : 'University of Toronto, Canada'
    }
  ];

  return (
    <div className="pb-20">
      <section className="bg-black py-20 lg:py-32">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-[40px] overflow-hidden shadow-2xl bg-black-accent aspect-[3/4] relative z-10 border-2 border-dashed border-gold/30 flex flex-col items-center justify-center group hover:border-gold/50 transition-all">
                 <div className="w-20 h-20 bg-gold/5 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <UserCheck className="w-10 h-10 text-gold/40" />
                 </div>
                 <span className="text-xs uppercase tracking-[0.4em] font-bold text-gold/30">{isRtl ? 'مساحة صورة السيرة الذاتية' : 'CV Photo Space'}</span>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold rounded-full flex items-center justify-center text-black z-20 shadow-xl">
                 <Award className="w-12 h-12" />
              </div>
            </div>
            <div>
              <SectionHeader
                subtitle={isRtl ? 'السيرة الذاتية' : 'Biography'}
                title={t.about.title}
              />
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                {t.about.bio}
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-10">
                {isRtl ? 'منذ سنواته الأولى في الممارسة الطبية، كرس الدكتور أكرم أمين السقاف نفسه للتميز في رعاية المرضى والتقدم الأكاديمي. اليوم، يُعتبر مرجعاً في المنطقة في مجال زراعة الكلى وجراحات المسالك البولية المعقدة.' : 'From his early years in medical practice, Dr. Akram Amin Al-Saggaf has dedicated himself to excellence in patient care and academic advancement. Today, he is considered a reference in the region for kidney transplantation and complex urological surgeries.'}
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold shrink-0">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{isRtl ? 'استشاري أول معتمد' : 'Senior Board Certified'}</h4>
                    <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold">Credentialed</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold shrink-0">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{isRtl ? 'خبير أكاديمي' : 'Academic Expert'}</h4>
                    <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold">Senior Specialist</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Timeline */}
      <section className="section-padding bg-black-accent">
        <div className="container-custom">
          <SectionHeader
            subtitle={isRtl ? 'المسيرة الأكاديمية' : 'Academic Journey'}
            title={t.about.education}
            centered
          />
          <div className="max-w-4xl mx-auto">
            <div className="relative py-10">
              {/* Timeline Line */}
              <div className={cn('absolute top-0 bottom-0 w-1 bg-gold/20', isRtl ? 'right-1/2 -mr-0.5' : 'left-1/2 -ml-0.5')} />
              
              <div className="space-y-20 relative">
                {milestones.map((m, i) => (
                  <div key={i} className="flex flex-col md:flex-row items-center gap-8 md:gap-0">
                    <div className={cn('md:w-1/2', i % 2 === 0 ? 'md:text-right' : 'md:order-2')}>
                      <div className={cn('bg-black p-8 rounded-2xl shadow-premium border border-white/5', i % 2 === 0 ? (isRtl ? 'md:ml-12' : 'md:mr-12') : (isRtl ? 'md:mr-12' : 'md:ml-12'))}>
                        <span className="text-gold font-bold font-sans mb-2 block">{m.year}</span>
                        <h4 className="text-xl font-bold text-white mb-2">{m.title}</h4>
                        <p className="text-gray-500">{m.desc}</p>
                      </div>
                    </div>
                    {/* Middle Orb */}
                    <div className="w-10 h-10 bg-gold rounded-full border-4 border-black shadow-lg relative z-10 shrink-0" />
                    <div className="md:w-1/2" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-gold text-black rounded-[50px] mx-4 lg:mx-10 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-black opacity-10 blur-3xl -z-0" />
        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <SectionHeader
                subtitle={isRtl ? 'رؤيتنا' : 'Our Vision'}
                title={t.about.philosophy}
                className="text-black"
                subtitleClassName="text-black/60"
                titleClassName="text-black"
              />
              <p className="text-black/70 text-lg leading-relaxed mb-8">
                {isRtl ? 'نحن نؤمن بأن كل مريض يستحق الحصول على أعلى مستويات الرعاية الممكنة. نلتزم بالنزاهة والتعاطف، ونستخدم أحدث المعارف الطبية لتحقيق أفضل النتائج الصحية.' : 'We believe that every patient deserves the highest standards of care. We are committed to integrity and compassion, using the latest medical knowledge to achieve the best health outcomes.'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center shrink-0">
                    <BookOpen className="w-6 h-6 text-black" />
                  </div>
                  <p className="text-sm text-black/80">{isRtl ? 'توعية المرضى بأساليب وقائية فعالة' : 'Educating patients on effective prevention'}</p>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6 text-black" />
                  </div>
                  <p className="text-sm text-black/80">{isRtl ? 'التطوير المهني المستمر وحضور المؤتمرات' : 'Continuous professional development and conference attendance'}</p>
                </div>
              </div>
            </div>
            <div className="hidden lg:block relative">
               <div className="rounded-[40px] overflow-hidden h-[500px] border border-black/20 bg-black flex items-center justify-center">
                  <span className="text-[10px] uppercase tracking-[0.5em] text-black/10 font-bold">{isRtl ? 'مساحة الصورة' : 'Photo Space'}</span>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
