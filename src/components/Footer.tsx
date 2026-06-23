/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HeartPulse, Mail, Phone, MapPin, Clock, ArrowRight, ShieldCheck, Award, X, Info } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');
  const [modalData, setModalData] = useState<{ title: string; description: string } | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleQuickLink = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 border-t border-gray-800 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 space-y-16">
        
        {/* Upper Column Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gray-800 pb-16">
          
          {/* Col 1: Brand details */}
          <div className="space-y-6">
            <div 
              onClick={() => handleQuickLink('home')} 
              className="flex items-center gap-3 cursor-pointer group text-white"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/10">
                <HeartPulse size={20} className="animate-pulse" />
              </div>
              <span className="text-xl font-display font-bold tracking-tight text-white">
                PrimeHealth <span className="text-emerald-400 font-medium text-xs border border-emerald-400/20 px-1.5 py-0.5 rounded-full bg-emerald-400/5">CENTER</span>
              </span>
            </div>
            
            <p className="text-sm text-gray-400 leading-relaxed">
              Providing exceptional medical care with experienced doctors, advanced medical systems, and compassionate clinical treatment tailored for families.
            </p>

            <div className="flex items-center gap-4 bg-gray-800/40 p-4 rounded-xl border border-gray-700/30">
              <Award className="text-emerald-400 shrink-0" size={24} />
              <div>
                <span className="text-xs font-bold text-gray-200 block uppercase tracking-wide">Joint Commission</span>
                <span className="text-[11px] text-gray-400">Accredited Clinical Hospital</span>
              </div>
            </div>
          </div>

          {/* Col 2: Hospital Wings & Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-6">Expert Specialties</h3>
            <ul className="space-y-3 text-sm">
              {[
                { name: 'General Practice', key: 'services' },
                { name: 'Cardiovascular Suite', key: 'services' },
                { name: 'Pediatric Clinic', key: 'services' },
                { name: 'Cosmetic Dentistry', key: 'services' },
                { name: 'Clinical Neuroscience', key: 'services' },
                { name: 'Orthopedical Ward', key: 'services' }
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleQuickLink(item.key)}
                    className="hover:text-blue-400 flex items-center gap-1 transition-colors cursor-pointer text-left"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Operating Timing Summary */}
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-6">Lobby hours</h3>
              <ul className="space-y-3.5 text-sm">
                <li className="flex items-start gap-2.5">
                  <Clock size={16} className="text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-gray-300 block">Monday – Friday</span>
                    <span className="text-xs text-gray-400">08:00 AM – 08:00 PM</span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock size={16} className="text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-gray-300 block">Saturday Clinic</span>
                    <span className="text-xs text-gray-400">09:00 AM – 05:00 PM</span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-2"></span>
                  <div>
                    <span className="font-bold text-emerald-400 block">Emergency & Trauma Center</span>
                    <span className="text-xs text-emerald-350">Open 24/7 Year Round</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-3">Newsletter</h3>
              <p className="text-xs text-gray-450 leading-relaxed mb-4">
                Subscribe to our secure circular for preventative medical briefs, immunization announcements, and healthy life habits.
              </p>
              
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    id="footer-email-input"
                    type="email"
                    placeholder="Enter patient email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-gray-800 text-white rounded-xl px-4 py-3 text-xs border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none pr-10 transition-all font-medium"
                  />
                  <button
                    type="submit"
                    id="footer-subscribe-btn"
                    className="absolute top-1 right-1 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-all"
                    title="Subscribe"
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>
                {subscribed && (
                  <div className="text-[11px] text-emerald-400 font-semibold bg-emerald-950/30 p-2.5 rounded-lg border border-emerald-800/30 animate-in fade-in duration-300">
                    Thank you! Subscribed to PrimeHealth Newsletter.
                  </div>
                )}
              </form>
            </div>
            
            {/* Direct Contact info */}
            <div className="space-y-2.5 text-xs text-gray-350">
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-blue-400" />
                <span>+1 (800) PRIMEHEALTH</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-blue-400" />
                <span>care@primehealth.org</span>
              </div>
            </div>
          </div>

        </div>

        {/* Lower Column Block */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-gray-500 pt-2">
          <div>
            <span>© {new Date().getFullYear()} PrimeHealth Medical Center. All professional rights reserved.</span>
          </div>
          <div className="flex gap-4.5 sm:gap-6 font-medium text-gray-400">
            <button 
              onClick={() => setModalData({
                title: 'HIPAA Medical Safeguards',
                description: 'PrimeHealth Center is fully Joint Commission accredited. All patient health records are protected with bank-grade 256-bit encryption under state and federal security mandates.'
              })} 
              className="hover:text-blue-400 cursor-pointer text-[11px]"
            >
              HIPAA Safeguards
            </button>
            <button 
              onClick={() => setModalData({
                title: 'Terms of Consultation',
                description: 'The details and parameters compiled in this patient admissions portal are for advisory reference only. Clinical consultations do not self-substitute formal triage or professional diagnostics.'
              })} 
              className="hover:text-blue-400 cursor-pointer text-[11px]"
            >
              Terms of Consultation
            </button>
            <button 
              onClick={() => setModalData({
                title: 'Regulatory Disclaimers',
                description: 'State safety guidelines and active practitioner consent protocols apply onto all submitted booking profiles. Contact reception Wing E directly for physical audits.'
              })} 
              className="hover:text-blue-400 cursor-pointer text-[11px]"
            >
              Regulatory Disclaimers
            </button>
          </div>
        </div>

      </div>

      {/* Info Dialog Modal */}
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
    </footer>
  );
}
