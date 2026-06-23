/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AppointmentInput, AppointmentSlip as SlipType } from '../types';
import AppointmentSlip from './AppointmentSlip';
import { Phone, PhoneCall, Mail, MapPin, Clock, Send, Calendar, User, Info, Smartphone, Check, HeartPulse, Sparkles, MapPinCheck, X, Search, ShieldAlert } from 'lucide-react';
import { safeStorage } from '../lib/storage';

export default function ContactView() {
  const [formData, setFormData] = useState<AppointmentInput>({
    fullName: '',
    email: '',
    phone: '',
    department: 'General Medicine',
    preferredDate: '',
    preferredTime: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [createdSlip, setCreatedSlip] = useState<SlipType | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [modalData, setModalData] = useState<{ title: string; description: string } | null>(null);

  // States for Voucher Finder Search
  const [searchPhone, setSearchPhone] = useState('');
  const [searchError, setSearchError] = useState('');

  // Pre-populate mock appointments if none exist in localStorage
  useEffect(() => {
    try {
      const existing = safeStorage.getItem('appointments');
      if (!existing) {
        const mockAppointments = [
          {
            bookingId: 'PH-384910',
            fullName: 'John Doe',
            email: 'johndoe@example.com',
            phone: '123-456-7890',
            department: 'Cardiology',
            preferredDate: '2026-07-15',
            preferredTime: '10:00',
            message: 'Routine checkup request.',
            assignedDoctor: 'Dr. Marcus Vance (Head of Cardiology)',
            roomNumber: 'Wing C, Floor 3, Suite 304',
            checkInTime: '09:45',
            preparationAdvice: 'Please avoid high-caffeine beverages, nicotine, and strenuous physical exertion for at least 4 hours prior to your appointment.'
          },
          {
            bookingId: 'PH-712345',
            fullName: 'Sarah Miller',
            email: 'sarah.miller@example.com',
            phone: '987-654-3210',
            department: 'Pediatrics',
            preferredDate: '2026-06-30',
            preferredTime: '14:30',
            message: 'Vaccination review.',
            assignedDoctor: 'Dr. Emma Stone (Chief Pediatrician)',
            roomNumber: 'Wing B, Floor 2, KidSuite 201',
            checkInTime: '14:15',
            preparationAdvice: 'Please bring the child\'s comprehensive immunization log book. We suggest bringing a comfort toy to satisfy the young patient.'
          }
        ];
        safeStorage.setItem('appointments', JSON.stringify(mockAppointments));
      }
    } catch (e) {
      console.error('Failed to pre-populate local appointments:', e);
    }
  }, []);

  // Smooth scroll to appointment booking form if requested
  useEffect(() => {
    if (safeStorage.getItem('scrollToBooking') === 'true') {
      safeStorage.removeItem('scrollToBooking');
      setTimeout(() => {
        const element = document.getElementById('booking-section');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 300);
    }
  }, []);

  // Handler for searching voucher by contact number
  const handleSearchVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError('');

    const formattedSearch = searchPhone.trim();
    if (!formattedSearch) {
      setSearchError('plz add invalid number');
      return;
    }

    try {
      const savedRaw = safeStorage.getItem('appointments');
      const savedList = savedRaw ? JSON.parse(savedRaw) : [];

      const cleanInput = formattedSearch.replace(/\D/g, '');

      // Search both exact string match and clean digits matching
      const found = savedList.find((appt: any) => {
        const cleanApptPhone = (appt.phone || '').replace(/\D/g, '');
        return (cleanInput && cleanApptPhone === cleanInput) || appt.phone === formattedSearch;
      });

      if (found) {
        setCreatedSlip(found);
        setSearchPhone('');
        setSearchError('');
      } else {
        setSearchError('plz add invalid number');
      }
    } catch (err) {
      console.error('Search error:', err);
      setSearchError('plz add invalid number');
    }
  };

  // Map chosen department to Doctor and instructions
  const getDoctorAssignment = (dept: string) => {
    switch (dept) {
      case 'Cardiology':
        return {
          doctor: 'Dr. Marcus Vance (Head of Cardiology)',
          room: 'Wing C, Floor 3, Suite 304',
          advice: 'Please avoid high-caffeine beverages, nicotine, and strenuous physical exertion for at least 4 hours prior to your appointment.'
        };
      case 'Pediatrics':
        return {
          doctor: 'Dr. Emma Stone (Chief Pediatrician)',
          room: 'Wing B, Floor 2, KidSuite 201',
          advice: 'Please bring the child\'s comprehensive immunization log book. We suggest bringing a comfort toy to satisfy the young patient.'
        };
      case 'Dental Care':
        return {
          doctor: 'Dr. Liam O\'Connor (Lead Cosmetic Orthodontist)',
          room: 'Wing A, Floor 2, DentClinic 211',
          advice: 'Please execute thorough dental oral brushing. If seeking restorative veneers/crowns, bring any prior panoramic 3D models.'
        };
      case 'Neurology':
        return {
          doctor: 'Dr. Alexander Wu (Head of Neuro-Diagnostics)',
          room: 'Wing C, Floor 4, NeuroScan 401',
          advice: 'Ensure clean hair (avoid heavy gels or sprays) if anticipating diagnostic electroencephalography (EEG) recordings.'
        };
      case 'Orthopedics':
        return {
          doctor: 'Dr. Sarah Jenkins (Sr. Orthopedic Surgeon)',
          room: 'Wing B, Floor 1, RehabArea 110',
          advice: 'Wear loose-fitting, comfortable athletic clothing to allow unhindered articular mobility testing.'
        };
      case 'Emergency Care':
        return {
          doctor: 'Dr. Robert Carter (Chief of Trauma & Emergency)',
          room: 'Wing D, Floor Ground, Critical Care Room',
          advice: 'For direct acute threats, disregard scheduled slots. Dispatch pre-paramedic telemetry immediately by dialing +1 (800) PRIMEHEALTH.'
        };
      case 'Telemedicine':
        return {
          doctor: 'Dr. Sylvia Vance (Telehealth Coordinator)',
          room: 'Virtual Secure Room (PrimeHealth Portal)',
          advice: 'Ensure your web video camera, microphone, and internet bandwith are steady. Join via link 5 minutes prior.'
        };
      case 'Laboratory Testing':
        return {
          doctor: 'Dr. Gregory House (Director of Pathology)',
          room: 'Wing C, Floor Ground, Central Lab',
          advice: 'For biochemical fast panels, fast strictly for 10-12 hours prior. Clear natural water is highly encouraged.'
        };
      default:
        return {
          doctor: 'Dr. Elena Rostova (Chief of Family Medicine)',
          room: 'Wing A, Floor 1, Suite 102',
          advice: 'Please prepare a complete overview list of current home pharmaceuticals and medical catalog allergies for clinical review.'
        };
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const assignment = getDoctorAssignment(formData.department);
    const bookingId = `PH-${Math.floor(100000 + Math.random() * 900000)}`;
    const [hours, minutes] = formData.preferredTime.split(':');
    let checkInHours = parseInt(hours) - 1;
    let checkInMinutes = parseInt(minutes) + 45;
    if (checkInMinutes >= 60) {
      checkInMinutes -= 60;
      checkInHours += 1;
    }
    const checkInTimeString = `${checkInHours.toString().padStart(2, '0')}:${checkInMinutes.toString().padStart(2, '0')}`;

    setTimeout(() => {
      setLoading(false);
      const newSlip = {
        bookingId,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        department: formData.department,
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
        message: formData.message,
        assignedDoctor: assignment.doctor,
        roomNumber: assignment.room,
        checkInTime: checkInTimeString,
        preparationAdvice: assignment.advice
      };

      setCreatedSlip(newSlip);

      // Save to localStorage list of appointments
      try {
        const saved = JSON.parse(safeStorage.getItem('appointments') || '[]');
        saved.push(newSlip);
        safeStorage.setItem('appointments', JSON.stringify(saved));
      } catch (err) {
        console.error('Error saving appointment:', err);
      }

      // Reset form variables
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        department: 'General Medicine',
        preferredDate: '',
        preferredTime: '',
        message: ''
      });
    }, 1800);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSuccess(true);
      setNewsletterEmail('');
      setTimeout(() => setNewsletterSuccess(false), 5000);
    }
  };

  return (
    <div className="space-y-24 pb-20 animate-in fade-in duration-500">
      
      {/* 1. CONTACT BANNER (Editorial Styling) */}
      <section className="relative overflow-hidden pt-12 pb-14 lg:pt-20 lg:pb-16 border-b border-slate-100 dark:border-slate-800/80">
        {/* Glow orbs mimicking Editorial theme */}
        <div className="absolute top-[10%] right-[-10%] w-80 h-80 bg-blue-100/50 dark:bg-blue-950/20 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl opacity-40 dark:opacity-20 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-emerald-100/50 dark:bg-emerald-950/20 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl opacity-45 dark:opacity-20 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/90 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest border border-blue-100/40 dark:border-blue-900/40 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00C896] animate-pulse"></span>
            admissions & Check-Ins
          </div>
          
          <h1 className="text-5xl md:text-6xl font-display font-light leading-[1.05] tracking-tight text-gray-900 dark:text-white max-w-3xl">
            Appointment Desk & <span className="font-bold block italic text-blue-600 dark:text-blue-400">Patient Admissions.</span>
          </h1>
          
          <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-2xl leading-relaxed font-sans">
            Register your clinical visitation variables, synchronize with premium physicians, and print your check-in barcode or directions map.
          </p>
        </div>
      </section>

      {/* 2. EMERGENCY HIGHLIGHT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-red-500/10 dark:bg-red-500/5 hover:bg-red-500/15 dark:hover:bg-red-500/10 border-2 border-red-500/30 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 duration-200 transition-colors">
          <div className="flex items-start gap-4">
            <div className="p-4 bg-red-600 rounded-full text-white animate-pulse">
              <PhoneCall size={28} />
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-display font-bold text-red-700 dark:text-red-400">
                24/7 Emergency Medical Assistance Available
              </h2>
              <p className="text-xs md:text-sm text-red-600 dark:text-red-300/80 leading-relaxed mt-1">
                For immediate life-threatening physical trauma, chemical emergencies, or cardiac arrest, bypass reservation registries and speak straight to our trauma coordinator.
              </p>
            </div>
          </div>

          <div className="text-center md:text-right shrink-0">
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium block">EMERGENCY HOTLINE (24H)</span>
            <a 
              href="tel:+1800PRIMEHEALTH"
              className="text-2xl md:text-3xl font-display font-bold text-red-600 hover:text-red-750 dark:text-red-400 hover:underline transition-colors mt-1 block"
            >
              +1 (800) PRIMEHEALTH
            </a>
          </div>
        </div>
      </section>

      {/* 3. MAIN FORM & CONTROLLER DETAILS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Column A: Contact Details & Map (Col 5) */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Voucher Finder Search Form Card */}
            <div className="bg-gradient-to-br from-blue-500/10 via-teal-500/5 to-transparent border border-blue-100 dark:border-slate-800/80 rounded-3xl p-8 space-y-6 shadow-sm">
              <div>
                <span className="text-[10px] uppercase bg-blue-600/10 dark:bg-blue-500/20 px-2.5 py-1 rounded-full text-blue-600 dark:text-blue-450 font-bold tracking-wider inline-block">
                  Voucher Finder
                </span>
                <h3 className="text-xl font-display font-medium text-gray-900 dark:text-white mt-3">
                  Find Registered Gatepass
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                  Enter your registered contact number to retrieve your check-in gatepass voucher instantly.
                </p>
              </div>

              <form onSubmit={handleSearchVoucher} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide flex items-center gap-1.5">
                    <Smartphone size={13} className="text-blue-500" />
                    <span>Contact Number</span>
                  </label>
                  <div className="relative">
                    <input
                      id="search-phone-input"
                      type="text"
                      placeholder="e.g. 123-456-7890"
                      value={searchPhone}
                      onChange={(e) => setSearchPhone(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl pl-4 pr-10 py-3.5 text-xs outline-none focus:border-blue-500 focus:bg-white dark:text-white font-medium shadow-inner"
                    />
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                      <Search size={15} />
                    </div>
                  </div>
                </div>

                {searchError && (
                  <div className="p-3.5 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 text-red-650 dark:text-red-450 text-xs rounded-xl font-bold flex items-center gap-2 animate-pulse">
                    <ShieldAlert size={14} className="shrink-0 text-red-500" />
                    <span>{searchError}</span>
                  </div>
                )}

                <button
                  id="search-voucher-btn"
                  type="submit"
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl text-xs flex items-center justify-center gap-2 shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-150 active:scale-95 cursor-pointer"
                >
                  <Search size={13} />
                  <span>Retrieve Gatepass Voucher</span>
                </button>
              </form>

              {/* Quick tip */}
              <div className="text-[11px] text-gray-400 flex items-start gap-1.5 bg-white/40 dark:bg-slate-900/40 p-3 rounded-xl border border-gray-100 dark:border-slate-800">
                <Info size={13} className="text-blue-500 shrink-0 mt-0.5" />
                <span>Try pre-registered contact: <strong className="text-gray-700 dark:text-gray-300 font-semibold font-mono">123-456-7890</strong> or book a new appointment to register your phone.</span>
              </div>
            </div>
            
            {/* Hours and Cards */}
            <div className="bg-white dark:bg-slate-900 border border-gray-151 dark:border-slate-801/80 rounded-3xl p-8 space-y-8 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-slate-800 pb-4">
                Clinical Contacts
              </h3>

              <div className="space-y-6">
                
                {/* Physical Location */}
                <div className="flex gap-4">
                  <div className="p-3 rounded-2xl bg-blue-50 dark:bg-slate-850/60 text-blue-600 dark:text-blue-400 shrink-0 h-11 w-11 flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-gray-400 font-bold block tracking-wider">Hospital Address</span>
                    <span className="text-xs md:text-sm text-gray-700 dark:text-gray-300 font-medium leading-relaxed block mt-1">
                      740 Prime Parkway, Wing E,<br />Science Heights, NY 10019
                    </span>
                  </div>
                </div>

                {/* Primary Contact line */}
                <div className="flex gap-4">
                  <div className="p-3 rounded-2xl bg-blue-50 dark:bg-slate-850/60 text-blue-600 dark:text-blue-400 shrink-0 h-11 w-11 flex items-center justify-center">
                    <Smartphone size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-gray-400 font-bold block tracking-wider">Direct Reception / Ext</span>
                    <span className="text-xs md:text-sm text-gray-700 dark:text-gray-300 font-medium block mt-1">
                      +1 (800) PRIMEHEALTH-EXT-9
                    </span>
                  </div>
                </div>

                {/* Electronic Mail */}
                <div className="flex gap-4">
                  <div className="p-3 rounded-2xl bg-blue-50 dark:bg-slate-850/60 text-blue-600 dark:text-blue-400 shrink-0 h-11 w-11 flex items-center justify-center">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-gray-400 font-bold block tracking-wider">E-Mail Assistance</span>
                    <span className="text-xs md:text-sm text-gray-700 dark:text-gray-300 font-semibold block mt-1">
                      care@primehealth.org
                    </span>
                  </div>
                </div>

                {/* Operating hours */}
                <div className="flex gap-4">
                  <div className="p-3 rounded-2xl bg-blue-50 dark:bg-slate-850/60 text-blue-600 dark:text-blue-400 shrink-0 h-11 w-11 flex items-center justify-center">
                    <Clock size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-gray-400 font-bold block tracking-wider">Lobby Visitation Hours</span>
                    <div className="text-xs text-gray-650 dark:text-gray-400 space-y-1 mt-1 font-medium">
                      <p>Weekdays: 08:00 AM – 08:00 PM</p>
                      <p>Saturdays: 09:00 AM – 05:00 PM</p>
                      <p className="text-emerald-600 dark:text-emerald-400 font-semibold">Sundays: Emergency Trauma (24/7)</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Google Map emulation block */}
            <div className="bg-white dark:bg-slate-900 border border-gray-151 dark:border-slate-801/80 rounded-3xl p-6.5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">Hospital Navigation Map</span>
                <span className="text-[10px] text-emerald-650 dark:text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10 font-bold">4.9 ★ (8k patient ratings)</span>
              </div>
              
              {/* Visual mini-map structured purely in CSS */}
              <div className="relative aspect-[16/10] bg-gray-100 dark:bg-slate-850 rounded-2xl overflow-hidden border border-gray-251 dark:border-slate-800 flex items-center justify-center cursor-pointer group">
                {/* Simulated streets lines with grid overlays */}
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="absolute bg-gray-605" style={{ left: `${i * 20}%`, top: 0, bottom: 0, width: '1.5px' }} />
                  ))}
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="absolute bg-gray-605" style={{ top: `${i * 20}%`, left: 0, right: 0, height: '1.5px' }} />
                  ))}
                </div>
                
                {/* Diagonal freeway */}
                <div className="absolute top-1/4 -left-10 right-10 h-10 bg-slate-200/50 dark:bg-slate-755/20 rotate-12 flex items-center justify-center text-[10px] text-gray-400 font-mono tracking-wider">
                  PRIME BOULEVARD (I-95)
                </div>

                <div className="absolute bottom-1/4 left-1/4 right-0 h-4 bg-emerald-500/10 dark:bg-emerald-500/5 -rotate-3 border-y border-emerald-500/20" />

                {/* Patient marker */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center relative z-10">
                  <div className="p-3 bg-blue-600 rounded-full text-white inline-block animate-bounce shadow-lg shadow-blue-500/30">
                    <HeartPulse size={18} />
                  </div>
                  <span className="text-[11px] font-bold bg-gray-900 border border-gray-800 text-white px-2.5 py-1 rounded-lg block mt-2 shadow-md">
                    PrimeHealth Center Wing E
                  </span>
                </div>

                {/* Overlay control hints */}
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 duration-200 flex items-center justify-center transition-opacity">
                  <button
                    onClick={() => setModalData({
                      title: 'Simulated Route Navigation',
                      description: 'Simulating active route tracking: Direct routing from your current coordinates to PrimeHealth Center Reception Wing E. Estimated arrival is 14 minutes with moderate traffic.'
                    })}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl text-xs shadow-md"
                  >
                    <MapPinCheck size={14} />
                    <span>Get Directions</span>
                  </button>
                </div>
              </div>

              <div className="text-center">
                <p className="text-[11px] text-gray-400">
                  Convenient multi-level parking available free of charge in Wing D lower levels.
                </p>
              </div>
            </div>

          </div>

          {/* Column B: Interactive Appointment Booking Form (Col 7) */}
          <div id="booking-section" className="lg:col-span-7 bg-white dark:bg-slate-900 border border-gray-151 dark:border-slate-801/80 rounded-3xl p-8 shadow-sm space-y-6 relative">
            <div className="border-b border-gray-100 dark:border-slate-800 pb-4">
              <h3 className="text-xl font-display font-medium text-gray-900 dark:text-white">
                Book Specialized Appointment
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Enter your medical preferences. On submission, the patient dashboard registers an admission voucher and assigns your dedicated clinical physician.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide flex items-center gap-1.5">
                  <User size={13} className="text-blue-500" />
                  <span>Full Name</span>
                </label>
                <input
                  id="form-fullName"
                  name="fullName"
                  type="text"
                  placeholder="e.g. Richard Harrison"
                  value={formData.fullName}
                  onChange={handleInput}
                  required
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-xs outline-none focus:border-blue-500 focus:bg-white dark:border-slate-800 dark:bg-slate-850 dark:text-white dark:focus:border-blue-500 font-medium transition-all"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Email address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                    Email Address
                  </label>
                  <input
                    id="form-email"
                    name="email"
                    type="email"
                    placeholder="e.g. richard@mail.com"
                    value={formData.email}
                    onChange={handleInput}
                    required
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-xs outline-none focus:border-blue-500 focus:bg-white dark:border-slate-800 dark:bg-slate-850 dark:text-white dark:focus:border-blue-500 font-medium transition-all"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                    Phone Number
                  </label>
                  <input
                    id="form-phone"
                    name="phone"
                    type="tel"
                    placeholder="e.g. +1 (555) 019-9112"
                    value={formData.phone}
                    onChange={handleInput}
                    required
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-xs outline-none focus:border-blue-500 focus:bg-white dark:border-slate-800 dark:bg-slate-850 dark:text-white dark:focus:border-blue-500 font-medium transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Department drop-down selection */}
                <div className="space-y-1.5 md:col-span-1">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                    Clinical Department
                  </label>
                  <select
                    id="form-department"
                    name="department"
                    value={formData.department}
                    onChange={handleInput}
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-xs outline-none focus:border-blue-500 focus:bg-white dark:border-slate-800 dark:bg-slate-850 dark:text-white dark:focus:border-blue-500 font-semibold cursor-pointer transition-all"
                  >
                    {[
                      'General Medicine',
                      'Cardiology',
                      'Pediatrics',
                      'Dental Care',
                      'Neurology',
                      'Orthopedics',
                      'Emergency Care',
                      'Telemedicine',
                      'Laboratory Testing'
                    ].map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                {/* Preferred Date */}
                <div className="space-y-1.5 md:col-span-1">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide flex items-center gap-1">
                    <Calendar size={13} className="text-blue-500" />
                    <span>Preferred Date</span>
                  </label>
                  <input
                    id="form-preferredDate"
                    name="preferredDate"
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.preferredDate}
                    onChange={handleInput}
                    required
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-xs outline-none focus:border-blue-500 focus:bg-white dark:border-slate-800 dark:bg-slate-850 dark:text-white dark:focus:border-blue-500 font-semibold cursor-pointer transition-all"
                  />
                </div>

                {/* Preferred Time block selection */}
                <div className="space-y-1.5 md:col-span-1">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                    Preferred Time
                  </label>
                  <select
                    id="form-preferredTime"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleInput}
                    required
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-xs outline-none focus:border-blue-500 focus:bg-white dark:border-slate-800 dark:bg-slate-850 dark:text-white dark:focus:border-blue-500 font-semibold cursor-pointer transition-all"
                  >
                    <option value="">Choose timeslot...</option>
                    <option value="09:00">09:00 AM</option>
                    <option value="10:30">10:30 AM</option>
                    <option value="11:15">11:15 AM</option>
                    <option value="13:00">01:00 PM</option>
                    <option value="14:30">02:30 PM</option>
                    <option value="16:00">04:00 PM</option>
                    <option value="17:15">05:15 PM</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                  Clinical Symptoms / Medical Remarks (Optional)
                </label>
                <textarea
                  id="form-message"
                  name="message"
                  rows={4}
                  placeholder="Detail any background symptoms or medical record references..."
                  value={formData.message}
                  onChange={handleInput}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-xs outline-none focus:border-blue-500 focus:bg-white dark:border-slate-800 dark:bg-slate-850 dark:text-white dark:focus:border-blue-500 font-medium transition-all resize-none"
                />
              </div>

              {/* Informative Disclaimer */}
              <div className="bg-blue-50/50 dark:bg-slate-855/30 p-4 rounded-xl border border-blue-100/30 flex gap-3">
                <Info size={16} className="text-blue-550 shrink-0 mt-0.5" />
                <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-semibold">
                  By submitting this consultation request, your files sync securely with reception. You will be allotted a dynamic medical gatepass immediately detailing fast food prepping rules for diagnostic screens.
                </p>
              </div>

              {/* CTA submit */}
              <button
                type="submit"
                id="submit-appointment-btn"
                disabled={loading}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold rounded-2xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 active:scale-[0.99] transition-all cursor-pointer"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Logging Credentials under Encryption...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Submit & Generate Check-in Voucher</span>
                  </>
                )}
              </button>

            </form>
          </div>

        </div>
      </section>

      {/* 4. CLINICAL DIRECT APPOINTMENT SLIP MODAL */}
      <AppointmentSlip 
        slip={createdSlip} 
        onClose={() => setCreatedSlip(null)} 
      />

      {/* 5. NEWSLETTER INTEGRATION CARD BACKGROUND */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-teal-500/10 via-emerald-500/5 to-transparent rounded-3xl p-10 border border-teal-500/20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-3">
            <span className="text-xs uppercase bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20 text-teal-600 dark:text-teal-400 font-bold tracking-widest">
              Digital Healthcare Dispatch
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-medium text-gray-950 dark:text-white">
              Stay Informed with Medical Tips
            </h2>
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xl">
              Get bi-weekly research reports on cardiovascular wellness, nutritional guides for pediatric development, and dental hygiene checkups compiled by our chief specialists.
            </p>
          </div>

          <div className="lg:col-span-5">
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <div className="flex gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Enter patient email..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl px-4 py-3.5 text-xs outline-none focus:border-teal-500 focus:bg-white dark:text-white font-medium"
                />
                <button
                  type="submit"
                  id="newsletter-subscribe-btn2"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-2xl text-xs flex items-center gap-1.5 shrink-0 shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  <Send size={13} />
                  <span>Join</span>
                </button>
              </div>
              
              {newsletterSuccess && (
                <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-400/20 flex items-center gap-1.5">
                  <Check size={14} />
                  <span>Success! You have subscribed to biological guides.</span>
                </div>
              )}
            </form>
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
