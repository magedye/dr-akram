import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpecialtyCard } from '../components/ui/SpecialtyCard';
import { 
  Activity, 
  ShieldCheck, 
  Stethoscope, 
  Microscope, 
  Syringe, 
  Crosshair, 
  Droplet,
  Zap
} from 'lucide-react';

export const Specialties = () => {
  const { language, isRtl } = useLanguage();
  const t = translations[language];

  const allSpecialties = [
    {
      title: isRtl ? 'زراعة الكلى' : 'Kidney Transplantation',
      description: isRtl ? 'عمليات زراعة الكلى للبالغين، زراعة الكلى التبادلية، ومتابعة ما بعد الزراعة.' : 'Adult kidney transplantation, exchange kidney transplantation, and post-transplant follow-up.',
      icon: Zap
    },
    {
      title: isRtl ? 'جراحة المسالك البولية بالروبوت' : 'Robotic Urology Surgery',
      description: isRtl ? 'جراحات دقيقة للغاية باستخدام أنظمة الروبوتات الجراحية المتقدمة.' : 'Highly precise surgeries using advanced robotic surgical systems.',
      icon: Crosshair
    },
    {
      title: isRtl ? 'سرطان الكلى والبروستاتا' : 'Kidney & Prostate Cancer',
      description: isRtl ? 'تشخيص وعلاج أورام الكلى والبروستاتا والمثانة بأفضل الأساليب الجراحية.' : 'Diagnosis and treatment of kidney, prostate, and bladder tumors with optimal surgical methods.',
      icon: Activity
    },
    {
      title: isRtl ? 'حصوات المسالك البولية' : 'Urinary Tract Stones',
      description: isRtl ? 'علاج وتفتيت حصوات الكلى والمثانة والحالب باستخدام الليزر والمناظير.' : 'Treatment and fragmentation of kidney, bladder, and ureter stones using laser and endoscopy.',
      icon: Microscope
    },
    {
      title: isRtl ? 'تضخم البروستاتا الحميد' : 'Benign Prostatic Hyperplasia',
      description: isRtl ? 'علاجات دوائية وجراحية حديثة لتضخم البروستاتا بما يضمن الحفاظ على جودة الحياة.' : 'Modern medical and surgical treatments for BPH, ensuring maintenance of quality of life.',
      icon: Stethoscope
    },
    {
      title: isRtl ? 'أمراض الذكورة والعقم' : 'Andrology & Infertility',
      description: isRtl ? 'تشخيص وعلاج حالات الضعف الجنسي وعقم الرجال بخصوصية تامة.' : 'Diagnosis and treatment of erectile dysfunction and male infertility with complete privacy.',
      icon: ShieldCheck
    }
  ];

  return (
    <div className="pb-32 bg-black">
      <section className="bg-gold py-24 lg:py-40 text-black rounded-b-[60px] lg:rounded-b-[100px] mb-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/clean-gray-paper.png')]" />
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
          <SectionHeader
            subtitle={isRtl ? 'مجالات الخبرة' : 'Expertise Areas'}
            title={t.home.specialtiesTitle}
            centered
            className="text-black mb-0"
            subtitleClassName="text-black/60"
            titleClassName="text-black"
          />
          <p className="mt-8 text-black/70 text-lg leading-relaxed font-medium">
             {isRtl ? 'نحن متخصصون في مجموعة واسعة من جراحات وعلاجات المسالك البولية، مع التركيز الخاص على زراعة الكلى والتقنيات الجراحية الدقيقة.' : 'We specialize in a wide range of urological surgeries and treatments, with a specific focus on kidney transplantation and precision surgical techniques.'}
          </p>
        </div>
      </section>

      <section>
        <div className="container-custom">
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allSpecialties.map((item, index) => (
              <SpecialtyCard
                key={index}
                title={item.title}
                description={item.description}
                Icon={item.icon}
                delay={index * 0.05}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Banner */}
      <section className="mt-32">
         <div className="container-custom">
            <div className="bg-black-accent rounded-[40px] p-12 lg:p-20 grid lg:grid-cols-2 gap-16 items-center border border-white/5">
               <div>
                  <h2 className="text-3xl font-bold text-white mb-6 leading-tight">
                    {isRtl ? 'لماذا تختار عيادة الدكتور السقاف؟' : 'Why Choose Dr. Al-Saggaf\'s Clinic?'}
                  </h2>
                  <div className="space-y-6">
                     {[
                        { title: isRtl ? 'أحدث التقنيات' : 'Advanced Technology', desc: isRtl ? 'نستخدم أحدث أجهزة الليزر والروبوتات الجراحية.' : 'We use the latest laser devices and surgical robots.' },
                        { title: isRtl ? 'خبرة عالمية' : 'Global Experience', desc: isRtl ? 'تدريب وزمالات من جامعات عالمية مرموقة.' : 'Training and fellowships from prestigious international universities.' },
                        { title: isRtl ? 'رعاية شاملة' : 'Comprehensive Care', desc: isRtl ? 'متابعة دقيقة لكل مريض من التشخيص حتى التعافي.' : 'Precise follow-up for every patient from diagnosis to recovery.' }
                     ].map((point, index) => (
                        <div key={index} className="flex gap-4">
                           <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl shadow-sm flex items-center justify-center text-gold shrink-0">
                              <ShieldCheck className="w-5 h-5" />
                           </div>
                           <div>
                              <h4 className="font-bold text-white">{point.title}</h4>
                              <p className="text-sm text-gray-400 mt-1">{point.desc}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
               <div className="relative">
                  <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl relative z-10 border border-gold/10 bg-black flex items-center justify-center">
                     <span className="text-[10px] uppercase tracking-[0.5em] text-white/5 font-bold">{isRtl ? 'مساحة الصورة' : 'Photo Space'}</span>
                  </div>
                  <div className="absolute -top-6 -right-6 w-3/4 h-3/4 bg-gold/10 -z-0 rounded-3xl blur-2xl" />
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};
