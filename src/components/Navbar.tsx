/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X, Sun, Moon, ShieldCheck, HeartPulse, Sparkles, PhoneCall } from 'lucide-react';
import { safeStorage } from '../lib/storage';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Navbar({ currentTab, setCurrentTab, darkMode, setDarkMode }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { key: 'home', label: 'Home Portal' },
    { key: 'services', label: 'Clinical Services' },
    { key: 'contact', label: 'Appointments & Contact' },
  ];

  const handleTabClick = (key: string) => {
    setCurrentTab(key);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookClick = () => {
    safeStorage.setItem('scrollToBooking', 'true');
    setCurrentTab('contact');
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 w-full transition-all duration-300 border-b border-gray-100 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Brand Identity / Logo */}
          <div 
            onClick={() => handleTabClick('home')} 
            className="flex items-center gap-3 cursor-pointer group text-gray-900 dark:text-white"
          >
            <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-blue-600 dark:bg-blue-500 overflow-hidden text-white transition-transform group-hover:scale-105 active:scale-95 shadow-md shadow-blue-500/10">
              <HeartPulse size={22} className="relative z-10 animate-pulse text-white" />
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            <div className="flex flex-col">
              <span className="text-xl font-display font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800 dark:from-white dark:to-blue-100 flex items-center gap-1.5">
                PrimeHealth <span className="text-emerald-500 dark:text-emerald-400 font-medium text-xs border border-emerald-500/20 px-1.5 py-0.5 rounded-full bg-emerald-500/5">CENTER</span>
              </span>
              <span className="text-[10px] font-mono tracking-widest text-gray-400 dark:text-gray-500 uppercase font-medium">
                Clinical Excellence
              </span>
            </div>
          </div>

          {/* Desktop Nav Actions */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-1 bg-gray-50 dark:bg-slate-850 p-1.5 rounded-xl border border-gray-100 dark:border-slate-800">
              {menuItems.map((item) => {
                const isActive = currentTab === item.key;
                return (
                  <button
                    key={item.key}
                    id={`nav-tab-${item.key}`}
                    onClick={() => handleTabClick(item.key)}
                    className={`relative px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                      isActive 
                        ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm border border-gray-100 dark:border-slate-700/50' 
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Quick Consultation CTA */}
            <button
              id="header-cta-book"
              onClick={handleBookClick}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95 transition-all duration-150 cursor-pointer"
            >
              <PhoneCall size={14} />
              <span>Book Appointment</span>
            </button>

            {/* Theme Toggle Button */}
            <button
              id="theme-toggle-btn"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-100 text-gray-500 dark:bg-slate-850 dark:hover:bg-slate-800 dark:border-slate-800 dark:text-gray-400 transition-colors cursor-pointer"
              aria-label="Toggle Theme Mode"
            >
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>

          {/* Mobile Right Bar */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Theme for mobile */}
            <button
              id="mobile-theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-500 dark:bg-slate-850 dark:hover:bg-slate-800 dark:border-slate-800 dark:text-gray-400 transition-colors"
              aria-label="Toggle Theme Mode"
            >
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* Hamburger Trigger */}
            <button
              id="mobile-menu-trigger"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2.5 rounded-xl bg-gray-50 hover:bg-gray-150 border border-gray-200 text-gray-700 dark:bg-slate-850 dark:hover:bg-slate-800 dark:border-slate-800 dark:text-gray-300"
              aria-label="Toggle Navigation Tray"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4 space-y-3 shadow-lg duration-200 transition-all">
          <div className="flex flex-col gap-2">
            {menuItems.map((item) => {
              const isActive = currentTab === item.key;
              return (
                <button
                  key={item.key}
                  id={`mobile-nav-tab-${item.key}`}
                  onClick={() => handleTabClick(item.key)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all ${
                    isActive 
                      ? 'bg-blue-50/50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 border border-blue-100/50 dark:border-slate-705' 
                      : 'text-gray-650 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-slate-850/50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-gray-100 dark:border-slate-850 flex flex-col gap-2">
            <button
              id="mobile-header-cta-book"
              onClick={handleBookClick}
              className="w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md shadow-blue-500/5"
            >
              <PhoneCall size={15} />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
