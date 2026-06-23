/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Clock, Star, Landmark, ChevronLeft, ChevronRight, Activity, Heart, Baby, Smile, Ambulance, Video, X, Info } from 'lucide-react';
import { SERVICES, TESTIMONIALS } from '../data';
import StatCounter from './StatCounter';
import { safeStorage } from '../lib/storage';

interface HomeViewProps {
  setCurrentTab: (tab: string) => void;
}

export default function HomeView({ setCurrentTab }: HomeViewProps) {
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [modalData, setModalData] = useState<{ title: string; description: string } | null>(null);

  // Auto scroll testimonials every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const handleNextReview = () => {
    setActiveTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrevReview = () => {
    setActiveTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  // Icon mapping helper for services
  const renderServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity': return <Activity className="text-blue-500" size={24} />;
      case 'Heart': return <Heart className="text-rose-500" size={24} />;
      case 'Baby': return <Baby className="text-amber-500" size={24} />;
      case 'Smile': return <Smile className="text-emerald-500" size={24} />;
      case 'Ambulance': return <Ambulance className="text-red-500" size={24} />;
      case 'Video': return <Video className="text-indigo-500" size={24} />;
      default: return <Activity className="text-blue-500" size={24} />;
    }
  };

  // Highlights only 6 featured clinical services
  const featuredServices = SERVICES.slice(0, 6);

  const trustAdvantages = [
    {
      title: 'Experienced Specialists',
      desc: 'Our staff consists exclusively of board-certified practitioners and premium medical directors accredited with global research experience.'
    },
    {
      title: '24/7 Emergency Support',
      desc: 'No-delay triage response schemes equipped with immediate in-transit paramedic communication feeds and ground-floor trauma units.'
    },
    {
      title: 'Advanced Medical Equipment',
      desc: 'Fully loaded digital neuro-scanning suites, ultra-quiet MRI resonators, laser-guided dental alignment, and automated diagnostic systems.'
    },
    {
      title: 'Affordable Healthcare',
      desc: 'Direct synchronization with 45+ health insurance providers, itemized upfront receipts, interest-free payment models, and clear transparent rates.'
    },
    {
      title: 'Fast Appointments',
      desc: 'Book secure slots online in under 5 minutes with our automated check-in voucher. Same-day urgent consults guaranteed.'
    },
    {
      title: 'Personalized Treatment',
      desc: 'We construct discrete patient healthcare frameworks encompassing biological profiling, nutritional charts, and ongoing care reviews.'
    }
  ];

  return (
    <div className="space-y-24 pb-20 animate-in fade-in duration-500">
      
      {/* 1. HERO SECTION (Editorial Layout) */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24">
        
        {/* Background glowing gradients / orbs */}
        <div className="absolute top-[10%] right-[-5%] w-64 h-64 bg-blue-100 dark:bg-blue-950/20 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl opacity-40 dark:opacity-20 pointer-events-none"></div>
        <div className="absolute bottom-[20%] left-[-5%] w-96 h-96 bg-emerald-100 dark:bg-emerald-950/20 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl opacity-40 dark:opacity-20 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Content */}
            <div className="flex flex-col gap-6 lg:pr-6">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-blue-50/90 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest border border-blue-100/40 dark:border-blue-900/40 shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00C896] animate-pulse"></span>
                World-Class Excellence
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-light leading-[1.05] tracking-tight text-gray-900 dark:text-white">
                Your Trusted <br /> Partner in <span className="font-bold block italic text-blue-600 dark:text-blue-400">Healthcare.</span>
              </h1>
              
              <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 leading-relaxed max-w-lg">
                Providing exceptional medical care with experienced doctors, advanced technology, and compassionate treatment for every patient.
              </p>
              
              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  id="hero-cta-book"
                  onClick={() => {
                    safeStorage.setItem('scrollToBooking', 'true');
                    setCurrentTab('contact');
                  }}
                  className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-gray-100 dark:text-slate-950 rounded-full text-xs font-bold shadow-lg shadow-slate-900/10 active:scale-[0.98] transition-all duration-200 cursor-pointer text-center"
                >
                  Book Appointment
                </button>
                <button
                  id="hero-cta-discover"
                  onClick={() => setCurrentTab('services')}
                  className="px-8 py-4 border border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 rounded-full text-xs font-bold active:scale-[0.98] transition-all duration-200 cursor-pointer text-center"
                >
                  Explore Services
                </button>
              </div>

              {/* Secure Badges Bottom */}
              <div className="grid grid-cols-2 gap-y-3.5 gap-x-4 pt-6 border-t border-slate-100 dark:border-slate-800/60 max-w-md">
                <div className="flex items-center gap-2.5 text-slate-650 dark:text-gray-450">
                  <CheckCircle2 className="text-emerald-500 shrink-0" size={17} />
                  <span className="text-xs font-semibold">HIPAA Secured Records</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-650 dark:text-gray-450">
                  <CheckCircle2 className="text-emerald-500 shrink-0" size={17} />
                  <span className="text-xs font-semibold">24/7 Response Feed</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-650 dark:text-gray-450">
                  <CheckCircle2 className="text-emerald-500 shrink-0" size={17} />
                  <span className="text-xs font-semibold">45+ Insurances Saved</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-650 dark:text-gray-450">
                  <CheckCircle2 className="text-emerald-400 shrink-0" size={17} />
                  <span className="text-xs font-semibold">Zero Wait Medical Triage</span>
                </div>
              </div>
            </div>

            {/* Right Column: Visual */}
            <div className="relative w-full h-[400px] sm:h-[480px] lg:h-[540px]">
              {/* Rotating backdrop card */}
              <div className="absolute inset-x-2 inset-y-2 lg:inset-x-4 lg:inset-y-4 bg-blue-500/5 dark:bg-blue-400/5 rounded-[40px] rotate-3 pointer-events-none"></div>
              
              <div className="absolute inset-0 bg-white dark:bg-slate-900 shadow-2xl rounded-[40px] overflow-hidden border border-slate-100/90 dark:border-slate-800/60">
                <div className="w-full h-full relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-transparent to-transparent"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000" 
                    alt="Modern premium clinical lobby" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating Glassmorphism Specialists Card */}
                  <div className="absolute bottom-6 left-6 right-6 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-white/20 dark:border-slate-800/50 p-5 rounded-2xl flex items-center justify-between shadow-xl">
                    <div className="flex items-center gap-4">
                      <div className="flex -space-x-3">
                        <img className="w-9 h-9 rounded-full border-2 border-white dark:border-slate-900 object-cover" src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=150&q=80" alt="Specialist Dr. Sarah" />
                        <img className="w-9 h-9 rounded-full border-2 border-white dark:border-slate-900 object-cover" src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80" alt="Specialist Dr. James" />
                        <img className="w-9 h-9 rounded-full border-2 border-white dark:border-slate-900 object-cover" src="https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&w=150&q=80" alt="Specialist Dr. Helen" />
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Active Specialists</div>
                        <div className="text-sm font-bold text-slate-800 dark:text-slate-100">50+ Professional Doctors</div>
                      </div>
                    </div>
                    <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-805"></div>
                    <div className="text-xs sm:text-sm font-bold italic text-emerald-600 dark:text-emerald-400 shrink-0">
                      98% Success Rate
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. NUMERIC CLINICAL METRICS STATS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCounter id="stat-exp" end={15} suffix="+" label="Years Experience" />
          <StatCounter id="stat-docs" end={50} suffix="+" label="Expert Doctors" />
          <StatCounter id="stat-depts" end={20} suffix="+" label="Medical Departments" />
          <StatCounter id="stat-patients" end={100000} suffix="+" label="Happy Patients" />
        </div>
      </section>

      {/* 3. ABOUT PRIMEHEALTH CENTER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Picture frame left */}
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-900">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80" 
                alt="Professional team meeting" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Float Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-gray-150 dark:border-slate-705 shadow-xl flex items-center gap-3.5">
              <div className="p-3 bg-emerald-500 rounded-xl text-white">
                <ShieldCheck size={24} />
              </div>
              <div>
                <span className="text-lg font-bold text-gray-900 dark:text-white block">100% Secure</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">SOC2 & HIPAA Compliant</span>
              </div>
            </div>
          </div>

          {/* Description blocks right */}
          <div className="lg:col-span-7 space-y-6 lg:pl-6">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 tracking-wider uppercase block">
              About PrimeHealth Center
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-medium text-gray-900 dark:text-white leading-tight">
              Setting the Gold Standard in <br />
              Related Clinical Care
            </h2>
            <p className="text-sm md:text-base text-gray-650 dark:text-gray-400 leading-relaxed">
              PrimeHealth Center is an internationally recognized multi-specialty healthcare institution dedicated to preserving physical health and wellness. Backed by rigorous medical research, experienced clinical doctors, and patient-first methodologies, we deliver full-spectrum diagnostics.
            </p>
            <p className="text-sm md:text-base text-gray-650 dark:text-gray-400 leading-relaxed">
              Whether you consult in-person inside our luxury wing suites or contact our digital telemedicine physicians, we emphasize absolute diagnostic security, prompt consultations, and customized therapeutic regimens.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4.5 pt-4 text-sm text-gray-750 dark:text-gray-300">
              {[
                'Interdisciplinary trauma specialists on call 24/7',
                'Advanced digital laboratory reporting panels',
                'Painless restorative treatments and cosmetic setups',
                'Encrypted telehealth conferencing panels'
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 font-medium">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <button
                id="doc-consult-about-btn"
                onClick={() => setCurrentTab('services')}
                className="group flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                <span>Read more about our specialized medicine departments</span>
                <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 4. FEATURED SERVICES (6 Cards) */}
      <section className="bg-gray-50/70 dark:bg-slate-850/30 border-y border-gray-100 dark:border-slate-800/60 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 tracking-wider uppercase block">
              Accredited Offerings
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-medium text-gray-900 dark:text-white">
              Featured Medical Services
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Explore our core clinical wings, driven by top-tier doctors and optimized diagnostic technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <div 
                key={service.id} 
                id={`featured-card-${service.id}`}
                className="group bg-white dark:bg-slate-900/65 rounded-3xl overflow-hidden border border-gray-150/80 dark:border-slate-801 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 duration-300 transition-all flex flex-col justify-between"
              >
                {/* Product/Service Header Cover */}
                <div className="relative aspect-[3/2] overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.name} 
                    className="w-full h-full object-cover group-hover:scale-105 duration-500 transition-all"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 p-3 rounded-2xl bg-white/90 dark:bg-slate-900/95 shadow-md border hover:scale-110 duration-200 transition-all">
                    {renderServiceIcon(service.iconName)}
                  </div>
                </div>

                {/* Card details */}
                <div className="p-6 md:p-7 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400">
                      {service.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                      {service.name}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-gray-500">
                    <span className="font-medium text-emerald-600 dark:text-emerald-400">
                      {service.specialistName}
                    </span>
                    <button
                      id={`inspect-${service.id}`}
                      onClick={() => setCurrentTab('services')}
                      className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 font-bold"
                    >
                      <span>Vitals Details</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <button
              id="all-services-link"
              onClick={() => setCurrentTab('services')}
              className="px-6 py-3 border border-gray-255 hover:border-gray-350 dark:border-slate-750 dark:hover:border-slate-655 text-xs font-bold text-gray-700 dark:text-gray-300 rounded-xl transition-all cursor-pointer inline-flex items-center gap-2 active:scale-95 bg-white dark:bg-slate-900 hover:bg-gray-50"
            >
              <span>View All 9 Department Specialties</span>
              <ArrowRight size={14} />
            </button>
          </div>

        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase block">
            The PrimeHealth Standard
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-medium text-gray-900 dark:text-white">
            Why Intentionally Choose Us
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
            We merge luxury service hospitality with hard accredited scientific discipline to ensure our patient safety indices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trustAdvantages.map((adv, idx) => (
            <div 
              key={idx} 
              id={`advantage-card-${idx}`}
              className="p-8 rounded-3xl bg-white dark:bg-slate-900/60 border border-gray-150/80 dark:border-slate-801 shadow-sm hover:shadow-xl duration-300 transition-all space-y-4 cursor-pointer hover:border-blue-500/20"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/5 dark:bg-blue-400/5 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm">
                0{idx + 1}
              </div>
              
              <h3 className="text-base font-bold text-gray-950 dark:text-white tracking-tight">
                {adv.title}
              </h3>
              
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                {adv.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TESTIMONIALS SLIDER SECTION */}
      <section className="bg-gray-50/70 dark:bg-slate-850/30 border-y border-gray-100 dark:border-slate-800/60 py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 tracking-wider uppercase block">
              Patient Voices
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-medium text-gray-900 dark:text-white">
              Trusted Clinicians, Restored Lives
            </h2>
          </div>

          {/* Testimonial Active Slider Component */}
          <div className="relative bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-12 border border-gray-151 dark:border-slate-801/80 shadow-lg min-h-[300px] flex flex-col justify-between">
            
            {/* Upper Stars */}
            <div className="flex gap-1 text-amber-500">
              {Array.from({ length: TESTIMONIALS[activeTestimonialIdx].rating }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>

            {/* Comment Body */}
            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed italic my-6">
              "{TESTIMONIALS[activeTestimonialIdx].comment}"
            </p>

            {/* Patients Profile Line */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-6 border-t border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-100 shrink-0">
                  <img 
                    src={TESTIMONIALS[activeTestimonialIdx].image} 
                    alt={TESTIMONIALS[activeTestimonialIdx].patientName} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                    {TESTIMONIALS[activeTestimonialIdx].patientName}
                  </h4>
                  <span className="text-[11px] text-gray-400 font-medium">
                    Age {TESTIMONIALS[activeTestimonialIdx].age} • Treated for <span className="text-emerald-650 dark:text-emerald-400 font-semibold">{TESTIMONIALS[activeTestimonialIdx].condition}</span>
                  </span>
                </div>
              </div>

              {/* Slider Toggles */}
              <div className="flex items-center gap-1.5 self-end sm:self-auto">
                <button
                  id="testimonial-prev-arrow"
                  onClick={handlePrevReview}
                  className="p-2 border border-gray-200 dark:border-slate-800 hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-650 dark:text-gray-350 rounded-xl transition-all cursor-pointer"
                  title="Previous testimonial"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-xs font-mono text-gray-400 mx-1">
                  {activeTestimonialIdx + 1} / {TESTIMONIALS.length}
                </span>
                <button
                  id="testimonial-next-arrow"
                  onClick={handleNextReview}
                  className="p-2 border border-gray-200 dark:border-slate-800 hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-650 dark:text-gray-350 rounded-xl transition-all cursor-pointer"
                  title="Next testimonial"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 7. PRE-FOOTER CTA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-3xl p-10 md:p-16 relative overflow-hidden shadow-2xl border border-blue-500/20">
          
          {/* Subtle vectors */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
          
          <div className="max-w-2xl relative z-10 space-y-6">
            <h2 className="text-3xl md:text-4xl font-display font-medium tracking-tight">
              Book Your Appointment Today
            </h2>
            <p className="text-sm md:text-base text-blue-105 leading-relaxed">
              Don’t postpone your bodily wellness. Connect or consult immediately with our chief specialists and secure your digital gatepass instantly.
            </p>
            
            <div className="flex flex-wrap items-center gap-4.5 pt-2">
              <button
                id="footer-cta-action"
                onClick={() => {
                  safeStorage.setItem('scrollToBooking', 'true');
                  setCurrentTab('contact');
                }}
                className="px-6.5 py-3.5 bg-white text-blue-700 font-bold hover:bg-blue-50 rounded-xl text-xs flex items-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>Request Appointment Slot</span>
                <ArrowRight size={14} />
              </button>
              
              <button
                id="footer-phone-action"
                onClick={() => setModalData({
                  title: 'Emergency Call Center',
                  description: 'The PrimeHealth emergency call dispatch lines are active 24/7. Please dial +1 (800) PRIMEHEALTH to speak directly with an active clinical triage practitioner.'
                })}
                className="px-6 py-3.5 bg-blue-700/60 text-white hover:bg-blue-700/80 rounded-xl text-xs font-bold border border-blue-400/20 transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Call Center: +1 (800) PRIMEHEALTH</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Info Modal */}
      {modalData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-100 dark:border-slate-800 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setModalData(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
              title="Close Dialog"
            >
              <X size={16} />
            </button>
            
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-xl">
                <Info size={18} />
              </div>
              <h4 className="text-base font-display font-bold text-gray-900 dark:text-white">
                {modalData.title}
              </h4>
            </div>
            
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-sans mb-6">
              {modalData.description}
            </p>
            
            <button
              onClick={() => setModalData(null)}
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-gray-100 dark:text-slate-950 text-white rounded-xl text-xs font-bold transition-all duration-200 active:scale-95"
            >
              Acknowledge
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
