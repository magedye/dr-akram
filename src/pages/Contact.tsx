import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from 'lucide-react';

export const Contact = () => {
  const { language, isRtl } = useLanguage();
  const t = translations[language];

  return (
    <div className="pb-32">
      <section className="bg-medical-light/30 py-20 lg:py-32">
        <div className="container-custom">
          <SectionHeader
            subtitle={isRtl ? 'تواصل معنا' : 'Get in Touch'}
            title={t.contact.title}
          />
          
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Contact Form */}
            <div className="lg:col-span-7">
               <div className="bg-white rounded-[32px] p-8 lg:p-12 shadow-premium border border-gray-100">
                  <div className="mb-10">
                     <h3 className="text-2xl font-bold text-gray-900 mb-2">{isRtl ? 'أرسل لنا رسالة' : 'Send us a Message'}</h3>
                     <p className="text-gray-500">{isRtl ? 'سنقوم بالرد عليك في أقرب وقت ممكن.' : 'We will get back to you as soon as possible.'}</p>
                  </div>
                  
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-700 mx-1">{t.contact.formName}</label>
                          <input 
                            type="text" 
                            className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-medical-blue/20 transition-all font-medium"
                            placeholder={isRtl ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                          />
                       </div>
                       <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-700 mx-1">{t.contact.formEmail}</label>
                          <input 
                            type="email" 
                            className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-medical-blue/20 transition-all font-medium"
                            placeholder="email@example.com"
                          />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-sm font-bold text-gray-700 mx-1">{isRtl ? 'الموضوع' : 'Subject'}</label>
                       <select className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-medical-blue/20 transition-all font-medium appearance-none">
                          <option>{isRtl ? 'حجز موعد جديد' : 'New Appointment Request'}</option>
                          <option>{isRtl ? 'استفسار طبي' : 'Medical Inquiry'}</option>
                          <option>{isRtl ? 'متابعة حالة' : 'Case Follow-up'}</option>
                          <option>{isRtl ? 'أخرى' : 'Other'}</option>
                       </select>
                    </div>
                    <div className="space-y-2">
                       <label className="text-sm font-bold text-gray-700 mx-1">{t.contact.formMessage}</label>
                       <textarea 
                          rows={5}
                          className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-medical-blue/20 transition-all font-medium resize-none"
                          placeholder={isRtl ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                       ></textarea>
                    </div>
                    <button className="w-full bg-medical-blue hover:bg-medical-dark text-white py-5 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3">
                       <Send className="w-5 h-5" />
                       {t.contact.submit}
                    </button>
                  </form>
               </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-5 space-y-8">
               <div className="premium-card">
                  <h3 className="text-xl font-bold text-gray-900 mb-8 flex items-center gap-2">
                     <MessageSquare className="w-6 h-6 text-medical-blue" />
                     {t.contact.info}
                  </h3>
                  <div className="space-y-8">
                     <div className="flex gap-5">
                        <div className="w-12 h-12 bg-medical-light rounded-2xl flex items-center justify-center text-medical-blue shrink-0">
                           <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                           <h4 className="font-bold text-gray-900 mb-1">{isRtl ? 'الموقع' : 'Location'}</h4>
                           <p className="text-sm text-gray-500 leading-relaxed">{t.contact.address}</p>
                        </div>
                     </div>
                     <div className="flex gap-5">
                        <div className="w-12 h-12 bg-medical-light rounded-2xl flex items-center justify-center text-medical-blue shrink-0">
                           <Phone className="w-6 h-6" />
                        </div>
                        <div>
                           <h4 className="font-bold text-gray-900 mb-1">{isRtl ? 'الهاتف' : 'Phone'}</h4>
                           <p className="text-sm text-gray-500 font-sans tracking-wide" dir="ltr">{t.contact.phone}</p>
                        </div>
                     </div>
                     <div className="flex gap-5">
                        <div className="w-12 h-12 bg-medical-light rounded-2xl flex items-center justify-center text-medical-blue shrink-0">
                           <Clock className="w-6 h-6" />
                        </div>
                        <div>
                           <h4 className="font-bold text-gray-900 mb-1">{isRtl ? 'ساعات العمل' : 'Working Hours'}</h4>
                           <p className="text-sm text-gray-500">{t.contact.workingHours}</p>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Map Placeholder */}
               <div className="rounded-[32px] overflow-hidden bg-gray-100 h-64 shadow-premium border border-gray-100 relative group">
                  <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-400 group-hover:bg-gray-300 transition-colors">
                     <MapPin className="w-12 h-12 mb-2" />
                     <span className="absolute bottom-6 font-bold uppercase text-[10px] tracking-widest">{isRtl ? 'عرض الخريطة التفاعلية' : 'View Interactive Map'}</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
