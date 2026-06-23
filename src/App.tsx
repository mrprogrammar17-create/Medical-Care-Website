/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ServicesView from './components/ServicesView';
import ContactView from './components/ContactView';
import { HeartPulse, ArrowUp, Sparkles, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { safeStorage } from './lib/storage';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = safeStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    try {
      if (typeof window !== 'undefined' && window.matchMedia) {
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
      }
    } catch (e) {
      console.warn('matchMedia failed:', e);
    }
    return false;
  });
  const [loading, setLoading] = useState(true);
  const [percent, setPercent] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Synchronize dynamic light / dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      safeStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      safeStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Loading animation simulation for medical credibility
  useEffect(() => {
    let start = 0;
    const interval = setInterval(() => {
      start += Math.floor(Math.random() * 15) + 5;
      if (start >= 100) {
        start = 100;
        clearInterval(interval);
        setTimeout(() => setLoading(false), 300);
      }
      setPercent(start);
    }, 120);

    return () => clearInterval(interval);
  }, []);

  // Float Scroll to top button toggler
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render respective clinical views
  const renderView = () => {
    switch (currentTab) {
      case 'services':
        return <ServicesView setCurrentTab={setCurrentTab} />;
      case 'contact':
        return <ContactView />;
      default:
        return <HomeView setCurrentTab={setCurrentTab} />;
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-900 text-white select-none">
        <div className="text-center space-y-6 max-w-sm px-6">
          
          {/* Logo element pulsing */}
          <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 shadow-xl shadow-blue-500/20 mb-2">
            <HeartPulse size={36} className="animate-pulse text-white" />
            <div className="absolute inset-0 rounded-2xl border-2 border-emerald-450 animate-ping opacity-25"></div>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-display font-bold tracking-tight">
              PrimeHealth <span className="text-emerald-400 font-medium text-xs border border-emerald-400/20 px-1.5 py-0.5 rounded-full bg-emerald-400/5">CENTER</span>
            </h1>
            <p className="text-xs text-gray-450 uppercase tracking-widest font-mono">
              Clinical Portal Initializing
            </p>
          </div>

          {/* Load indicator bar */}
          <div className="w-48 h-1 bg-gray-800 rounded-full overflow-hidden mx-auto">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-150 rounded-full"
              style={{ width: `${percent}%` }}
            />
          </div>

          <div className="flex justify-between text-[11px] font-mono text-gray-500 max-w-xs mx-auto">
            <span>SECURE HIPAA CORE</span>
            <span>{percent}%</span>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 font-sans transition-colors duration-300">
      
      {/* 1. STICKY HEALTH NAVBAR */}
      <Navbar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
      />

      {/* 2. DYNAMIC CONTENT RENDERS */}
      <main className="min-h-[750px]">
        {renderView()}
      </main>

      {/* 3. PREMIUM MEDICAL PORTAL FOOTER */}
      <Footer setCurrentTab={setCurrentTab} />

      {/* 4. SCROLL TO TOP ACCENT FLOATING BUTTON */}
      {showScrollTop && (
        <button
          id="scroll-to-top-floating"
          onClick={handleScrollTop}
          className="fixed bottom-6 right-6 z-40 p-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl shadow-xl hover:shadow-blue-500/10 active:scale-95 transition-all duration-200 cursor-pointer border border-blue-500/20"
          title="Scroll to Top"
        >
          <ArrowUp size={18} />
        </button>
      )}

    </div>
  );
}
