/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SERVICES, PROCESS_STEPS, FAQS } from '../data';
import { Service } from '../types';
import { Activity, Heart, Baby, Smile, Brain, Shield, Ambulance, Video, FlaskConical, Plus, Minus, ArrowRight, MapPin, DollarSign, CalendarCheck, HelpCircle, X, ChevronDown } from 'lucide-react';

interface ServicesViewProps {
  setCurrentTab: (tab: string) => void;
}

export default function ServicesView({ setCurrentTab }: ServicesViewProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>('f1');
  const [faqCategory, setFaqCategory] = useState<string>('All');

  // Help map icon names to Lucide icons
  const renderIcon = (iconName: string, size = 22, className = 'text-blue-500') => {
    switch (iconName) {
      case 'Activity': return <Activity size={size} className={className} />;
      case 'Heart': return <Heart size={size} className={className} />;
      case 'Baby': return <Baby size={size} className={className} />;
      case 'Smile': return <Smile size={size} className={className} />;
      case 'Brain': return <Brain size={size} className={className} />;
      case 'Shield': return <Shield size={size} className={className} />;
      case 'Ambulance': return <Ambulance size={size} className={className} />;
      case 'Video': return <Video size={size} className={className} />;
      case 'FlaskConical': return <FlaskConical size={size} className={className} />;
      default: return <Activity size={size} className={className} />;
    }
  };

  const categories = ['All', 'Appointments', 'Privacy & Security', 'Insurance & Billing', 'Clinics & Tech', 'Emergency'];
  
  const filteredFaqs = faqCategory === 'All' 
    ? FAQS 
    : FAQS.filter(f => f.category === faqCategory);

  const handleBookingRedirect = () => {
    setSelectedService(null);
    setCurrentTab('contact');
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <div className="space-y-24 pb-20 animate-in fade-in duration-500">
      
      {/* 1. SERVICES HERO BANNER (Editorial Styling) */}
      <section className="relative overflow-hidden pt-12 pb-14 lg:pt-20 lg:pb-16 border-b border-slate-100 dark:border-slate-800/80">
        {/* Glow orbs mimicking Editorial theme */}
        <div className="absolute top-[10%] right-[-10%] w-80 h-80 bg-blue-100/50 dark:bg-blue-950/20 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl opacity-40 dark:opacity-20 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-emerald-100/50 dark:bg-emerald-950/20 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl opacity-45 dark:opacity-20 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/90 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest border border-blue-100/40 dark:border-blue-900/40 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00C896] animate-pulse"></span>
            Specialized Department Portfolio
          </div>
          
          <h1 className="text-5xl md:text-6xl font-display font-light leading-[1.05] tracking-tight text-gray-900 dark:text-white max-w-3xl">
            Our Full Clinical <span className="font-bold block italic text-blue-600 dark:text-blue-400">Services Spectrum.</span>
          </h1>
          
          <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-2xl leading-relaxed font-sans">
            From emergency Level-I trauma operations to painless dental aesthetics, we provide 9 specialized medical care divisions running on clinical excellence and direct practitioner access.
          </p>
        </div>
      </section>

      {/* 2. SPECIFIC 9 SERVICE CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest block">
            Click to Inspect Service Vitals
          </span>
          <h2 className="text-2xl md:text-3xl font-display font-medium text-gray-950 dark:text-white">
            Comprehensive Clinical Divisions
          </h2>
          <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
            Select any card to view detailed therapeutic descriptions, physical wings, pricing index layers, and key practitioners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              onClick={() => setSelectedService(service)}
              className="group cursor-pointer bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-gray-151 dark:border-slate-801/80 shadow-sm hover:shadow-xl hover:border-blue-500/20 duration-300 transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-gray-100 dark:bg-slate-800">
                <img 
                  src={service.image} 
                  alt={service.name} 
                  className="w-full h-full object-cover group-hover:scale-105 duration-500 transition-all"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-xs text-white bg-blue-600/90 px-3.5 py-1.5 rounded-lg border border-blue-400/20 font-bold uppercase tracking-wider backdrop-blur-md">
                    Inspect Vitals details
                  </span>
                </div>
              </div>

              <div className="p-6.5 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400 tracking-wider">
                      {service.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mt-0.5 leading-tight">
                      {service.name}
                    </h3>
                  </div>
                  <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-slate-850 border border-gray-100 dark:border-slate-800 text-blue-500 shrink-0">
                    {renderIcon(service.iconName, 18, 'text-blue-600 dark:text-blue-400')}
                  </div>
                </div>

                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3">
                  {service.shortDescription}
                </p>

                <div className="pt-4 border-t border-gray-101 dark:border-slate-800/60 flex items-center justify-between text-[11px] text-gray-400">
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    {service.specialistName}
                  </span>
                  <span className="font-mono text-[10px] bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded text-gray-600 dark:text-gray-300">
                    WING-ACCESSIBLE
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CLINICAL TREATMENT PROCESS FLOW */}
      <section className="bg-gray-50/70 dark:bg-slate-850/30 border-y border-gray-100 dark:border-slate-800/60 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block">
              Patient Journey
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-medium text-gray-950 dark:text-white">
              Our 5-Stage Clinical Treatment Process
            </h2>
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              We monitor every stage of your recovery journey with precise diagnostics and structured post-care feedback loop schedules.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {PROCESS_STEPS.map((step, idx) => (
              <div 
                key={step.id} 
                id={`process-step-${step.id}`}
                className="relative bg-white dark:bg-slate-900 rounded-3xl p-6.5 border border-gray-151 dark:border-slate-801/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                {/* Visual Connector Line for Desktops */}
                {idx < PROCESS_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[2px] bg-gray-200 dark:bg-slate-800 z-0"></div>
                )}

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-mono font-bold text-blue-600/15 dark:text-blue-400/25">
                      0{step.id}
                    </span>
                    <span className="text-[10px] font-mono tracking-wider font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10">
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-gray-950 dark:text-white leading-tight">
                    {step.title}
                  </h3>
                  
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLINICAL FAQ ACCORDION SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4">
          <HelpCircle size={32} className="mx-auto text-blue-500" />
          <h2 className="text-2xl md:text-3xl font-display font-medium text-gray-950 dark:text-white">
            Medical Care FAQs
          </h2>
          <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Find answers regarding digital check-ins, medical data security protocols, billing, and telemedicine options.
          </p>
        </div>

        {/* Category Pill Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`faq-filter-${cat.toLowerCase().replace(/ /g, '-')}`}
              onClick={() => setFaqCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                faqCategory === cat 
                  ? 'bg-blue-600 text-white shadow-sm' 
                  : 'bg-gray-100 hover:bg-gray-150 text-gray-650 dark:bg-slate-850 dark:hover:bg-slate-800 dark:text-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion Component */}
        <div className="space-y-4.5">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className="rounded-2xl bg-white dark:bg-slate-905 border border-gray-151 dark:border-slate-801/80 overflow-hidden shadow-sm"
              >
                <button
                  id={`faq-trigger-${faq.id}`}
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-sm md:text-base text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <span className="leading-tight">{faq.question}</span>
                  <div className={`shrink-0 p-1 rounded-lg bg-gray-55 dark:bg-slate-850 duration-200 transition-transform ${isOpen ? 'rotate-180 text-blue-500' : 'rotate-0 text-gray-400'}`}>
                    <ChevronDown size={18} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-0.5 text-xs md:text-sm text-gray-500 dark:text-gray-400 border-t border-gray-50 dark:border-slate-850 leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. INDEPENDENT VITALSpopup/MODAL OVERLAY FOR SELECTED SERVICES */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/50 backdrop-blur-md">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-slate-800 animate-in fade-in zoom-in duration-250">
            
            {/* Header image cover */}
            <div className="relative aspect-[16/9] overflow-hidden">
              <img 
                src={selectedService.image} 
                alt={selectedService.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button 
                id="close-service-modal"
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900/80 text-white backdrop-blur-md transition-colors"
                title="Dismiss Vitals"
              >
                <X size={20} />
              </button>

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                <div>
                  <span className="text-[10px] font-bold uppercase text-emerald-400 tracking-widest block mb-1">
                    {selectedService.category}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-display font-medium text-white">
                    {selectedService.name}
                  </h2>
                </div>
              </div>
            </div>

            {/* Modal details layout */}
            <div className="p-6 md:p-8 space-y-6">
              <p className="text-xs md:text-sm text-gray-650 dark:text-gray-300 leading-relaxed">
                {selectedService.longDescription}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100 dark:border-slate-800">
                <div className="space-y-3">
                  <span className="text-[10px] uppercase text-gray-400 font-bold block tracking-wider">Clinician specialty lead</span>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-blue-105 border border-blue-200 flex items-center justify-center text-xs font-bold text-blue-600">
                      DR
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-900 dark:text-white leading-none">{selectedService.specialistName}</h4>
                      <span className="text-[10px] text-gray-400">{selectedService.specialistRole}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3.5">
                  <div className="flex items-center gap-2">
                    <MapPin size={15} className="text-blue-500 shrink-0" />
                    <span className="text-xs text-gray-650 dark:text-gray-300">
                      <strong>Location:</strong> {selectedService.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign size={15} className="text-emerald-500 shrink-0" />
                    <span className="text-xs text-gray-650 dark:text-gray-300">
                      <strong>Pricing:</strong> {selectedService.priceGuide}
                    </span>
                  </div>
                </div>
              </div>

              {/* Core capabilities bullet list */}
              <div className="bg-blue-50/50 dark:bg-slate-850/50 border border-blue-100/30 dark:border-slate-800 p-4.5 rounded-2xl">
                <span className="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-400 tracking-wide block mb-2.5">
                  Core Clinical Capabilities
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700 dark:text-gray-300">
                  {selectedService.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5"></span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal actions */}
            <div className="bg-gray-50 dark:bg-slate-850/80 px-6 py-4 flex gap-3 justify-end border-t border-gray-100 dark:border-slate-800">
              <button
                id="modal-decline-consult"
                onClick={() => setSelectedService(null)}
                className="px-4.5 py-2 rounded-xl text-xs font-semibold text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                Go Back
              </button>
              
              <button
                id="modal-book-consult-redirect"
                onClick={handleBookingRedirect}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
              >
                <CalendarCheck size={14} />
                <span>Book Specialty Consultation</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
