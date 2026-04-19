import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Building2, Building, Landmark, Award } from 'lucide-react';

export const Affiliations = () => {
  const { language, isRtl } = useLanguage();
  const t = translations[language];

  const affiliations = [
    {
      name: isRtl ? 'مستشفى الملك فيصل التخصصي' : 'King Faisal Specialist Hospital',
      role: isRtl ? 'استشاري جراحة الكلى والمسالك' : 'Consultant Urological Surgeon',
      icon: Building2,
      location: isRtl ? 'الرياض/جدة، السعودية' : 'Riyadh/Jeddah, KSA'
    },
    {
      name: isRtl ? 'جامعة الملك سعود' : 'King Saud University',
      role: isRtl ? 'أستاذ مشارك' : 'Associate Professor',
      icon: Landmark,
      location: isRtl ? 'كلية الطب' : 'College of Medicine'
    },
    {
      name: isRtl ? 'الجمعية الأمريكية للمسالك البولية' : 'American Urological Association (AUA)',
      role: isRtl ? 'عضو نشط' : 'Active Member',
      icon: Award,
      location: 'International'
    },
    {
       name: isRtl ? 'الجمعية الأوروبية للمسالك البولية' : 'European Association of Urology (EAU)',
       role: isRtl ? 'عضو زميل' : 'Fellow Member',
       icon: Building,
       location: 'International'
    }
  ];

  return (
    <div className="pb-32 bg-black">
      <section className="bg-black-accent py-24 lg:py-32 border-b border-white/5">
        <div className="container-custom">
          <SectionHeader
            subtitle={isRtl ? 'التعاون المؤسسي' : 'Institutional Collaboration'}
            title={t.nav.affiliations}
            centered
          />
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {affiliations.map((aff, index) => (
              <div key={index} className="premium-card flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                 <div className="w-16 h-16 bg-gold/10 border border-gold/20 rounded-2xl flex items-center justify-center text-gold shrink-0">
                    <aff.icon className="w-8 h-8" />
                 </div>
                 <div>
                    <h3 className="text-xl font-bold text-white mb-1">{aff.name}</h3>
                    <p className="text-gold font-semibold text-sm mb-2">{aff.role}</p>
                    <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">{aff.location}</div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition Banner */}
      <section className="section-padding">
         <div className="container-custom">
             <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold text-white mb-12">{isRtl ? 'الاعتمادات والتكريمات الدولية' : 'International Accreditations & Recognitions'}</h2>
                <div className="flex flex-wrap justify-center gap-10 opacity-20">
                   {[1,2,3,4].map(i => (
                      <div key={i} className="flex flex-col items-center gap-4">
                         <div className="w-20 h-20 bg-gold/20 rounded-full border border-gold/40" />
                         <div className="h-2 w-24 bg-gold/20 rounded-full" />
                      </div>
                   ))}
                </div>
                <p className="mt-16 text-gray-500 max-w-2xl mx-auto italic">
                  {isRtl ? 'الدكتور السقاف يلتزم بأعلى المعايير المهنية التي تضعها المنظمات الطبية العالمية الرائدة.' : 'Dr. Al-Saggaf adheres to the highest professional standards set by leading global medical organizations.'}
                </p>
             </div>
         </div>
      </section>
    </div>
  );
};
