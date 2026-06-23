/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppointmentSlip as SlipType } from '../types';
import { Calendar, Clock, MapPin, User, Phone, CheckCircle2, Printer, X, Mail } from 'lucide-react';
import { jsPDF } from 'jspdf';

interface AppointmentSlipProps {
  slip: SlipType | null;
  onClose: () => void;
}

export default function AppointmentSlip({ slip, onClose }: AppointmentSlipProps) {
  if (!slip) return null;

  const handlePrint = () => {
    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'a5'
      });

      // Dark blue header band
      doc.setFillColor(37, 99, 235); // blue-600
      doc.rect(0, 0, 420, 90, 'F');

      // Header Title
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.text('PRIMEHEALTH CENTER', 30, 40);

      // Header Subtitle
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.text('REGISTRATION VOUCHER & GATEPASS', 30, 58);
      doc.text(`BOOKING ID: ${slip.bookingId}`, 30, 74);

      // Content body
      doc.setTextColor(31, 41, 55); // dark grey

      // Draw lines to box it nicely
      doc.setDrawColor(229, 231, 235);
      doc.setFillColor(249, 250, 251);
      doc.roundedRect(20, 110, 380, 250, 8, 8, 'FD');

      // Labels and Values
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('Patient Name:', 40, 140);
      doc.setFont('helvetica', 'normal');
      doc.text(slip.fullName || '', 160, 140);

      doc.setFont('helvetica', 'bold');
      doc.text('Contact Phone:', 40, 165);
      doc.setFont('helvetica', 'normal');
      doc.text(slip.phone || '', 160, 165);

      doc.setFont('helvetica', 'bold');
      doc.text('Scheduled Date:', 40, 190);
      doc.setFont('helvetica', 'normal');
      doc.text(slip.preferredDate || '', 160, 190);

      doc.setFont('helvetica', 'bold');
      doc.text('Arrival Time:', 40, 215);
      doc.setFont('helvetica', 'normal');
      doc.text(`${slip.preferredTime || ''} (Check-in at ${slip.checkInTime || ''})`, 160, 215);

      doc.setFont('helvetica', 'bold');
      doc.text('Assigned Clinician:', 40, 240);
      doc.setFont('helvetica', 'normal');
      doc.text(slip.assignedDoctor || '', 160, 240);

      doc.setFont('helvetica', 'bold');
      doc.text('Location:', 40, 265);
      doc.setFont('helvetica', 'normal');
      doc.text(`${slip.roomNumber || ''} (${slip.department || ''})`, 160, 265);

      // Green Instructions block
      doc.setFillColor(240, 253, 244);
      doc.setDrawColor(220, 252, 231);
      doc.roundedRect(30, 285, 360, 60, 4, 4, 'FD');

      doc.setTextColor(21, 128, 61); // emerald-700
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.text('CLINICAL PREPARATION INSTRUCTIONS:', 40, 305);
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      const advice = slip.preparationAdvice || 'Arrive 15 minutes before the registered slot.';
      const lines = doc.splitTextToSize(advice, 340);
      doc.text(lines, 40, 318);

      // Barcode visualization
      doc.setTextColor(31, 41, 55);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.text('SECURE BARCODE GATEPASS', 130, 385);

      // Draw manual barcode bars
      doc.setFillColor(31, 41, 55);
      let startX = 110;
      for (let i = 0; i < 40; i++) {
        const width = (i % 3 === 0) ? 1 : (i % 5 === 0) ? 3 : 2;
        const spacing = (i % 4 === 0) ? 4 : 2;
        doc.rect(startX, 395, width, 30, 'F');
        startX += width + spacing;
      }

      doc.setFont('courier', 'bold');
      doc.setFontSize(10);
      doc.text(slip.bookingId, 175, 440);

      // Save the PDF
      doc.save(`Gatepass-${slip.bookingId}.pdf`);
    } catch (error) {
      console.error('Failed to generate PDF:', error);
      // Fallback to window print if any issue
      window.print();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-md">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-slate-800 animate-in fade-in zoom-in duration-300">
        
        {/* Receipt Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-800 dark:to-blue-900 px-6 py-6 text-white relative">
          <button 
            id="close-slip-btn"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="Dismiss Voucher"
          >
            <X size={20} />
          </button>
          
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-500 rounded-full animate-pulse">
              <CheckCircle2 size={24} className="text-white" />
            </div>
            <div>
              <span className="text-xs uppercase bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-400 text-emerald-200 font-semibold tracking-wider">
                Confirmed Appointment
              </span>
              <h2 className="text-2xl font-display font-bold mt-1">Registration Voucher</h2>
            </div>
          </div>
          <p className="text-xs text-blue-100 mt-1">
            Please present this barcode or registration ID at Wing Reception on check-in.
          </p>
        </div>

        {/* Voucher Content */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 dark:bg-slate-850 p-5 rounded-2xl border border-gray-100 dark:border-slate-800">
            
            {/* Column A */}
            <div className="space-y-4">
              <div>
                <span className="text-[10px] uppercase text-gray-400 font-bold block tracking-wider">Patient Name</span>
                <div className="flex items-center gap-2 mt-1 text-gray-800 dark:text-gray-200 font-semibold">
                  <User size={16} className="text-blue-500" />
                  <span>{slip.fullName}</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase text-gray-400 font-bold block tracking-wider">Primary Phone</span>
                <div className="flex items-center gap-2 mt-1 text-gray-700 dark:text-gray-300 text-sm">
                  <Phone size={14} className="text-gray-400" />
                  <span>{slip.phone}</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase text-gray-400 font-bold block tracking-wider">Scheduled Date</span>
                <div className="flex items-center gap-2 mt-1 text-gray-800 dark:text-gray-200 font-semibold text-sm">
                  <Calendar size={15} className="text-blue-500" />
                  <span>{slip.preferredDate}</span>
                </div>
              </div>
            </div>

            {/* Column B */}
            <div className="space-y-4">
              <div>
                <span className="text-[10px] uppercase text-gray-400 font-bold block tracking-wider">Assigned Clinician</span>
                <div className="flex items-center gap-2 mt-1 text-gray-800 dark:text-gray-200 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>{slip.assignedDoctor}</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase text-gray-400 font-bold block tracking-wider">Clinic & Room Location</span>
                <div className="flex items-center gap-2 mt-1 text-gray-700 dark:text-gray-300 text-sm">
                  <MapPin size={14} className="text-emerald-500" />
                  <span>{slip.roomNumber} ({slip.department})</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase text-gray-400 font-bold block tracking-wider">Target Arrival Time</span>
                <div className="flex items-center gap-2 mt-1 text-gray-800 dark:text-gray-200 font-semibold text-sm">
                  <Clock size={15} className="text-blue-500" />
                  <span>{slip.preferredTime} <span className="text-xs text-gray-400 font-normal">(Arrive at {slip.checkInTime})</span></span>
                </div>
              </div>
            </div>
          </div>

          {/* Clinical Prep Guidelines */}
          <div className="bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 p-4 rounded-xl">
            <span className="text-[10px] uppercase text-emerald-700 dark:text-emerald-400 font-bold block tracking-wide mb-1">
              Clinical Pre-Check Instructions
            </span>
            <p className="text-xs text-emerald-840 dark:text-emerald-300 leading-relaxed">
              {slip.preparationAdvice}
            </p>
          </div>

          {/* Luxury Barcode Block */}
          <div className="flex flex-col items-center justify-center pt-2 border-t border-dashed border-gray-200 dark:border-slate-850">
            <div className="text-center">
              <span className="text-[10px] uppercase text-gray-400 font-bold tracking-widest block mb-2">Registration ID Codeline</span>
              <div className="relative group cursor-pointer inline-block">
                {/* Visual Barcode emulation */}
                <div className="flex items-center gap-[2px] h-12 bg-white px-4 py-2 rounded border border-gray-100 dark:bg-slate-900 dark:border-slate-800">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="bg-gray-800 dark:bg-gray-200"
                      style={{ 
                        width: i % 5 === 0 ? '4px' : i % 3 === 0 ? '1px' : i % 2 === 0 ? '2px' : '3px',
                        height: '100%',
                        opacity: i % 7 === 0 ? 0.7 : 1
                      }}
                    />
                  ))}
                </div>
              </div>
              <span className="text-xs font-mono font-semibold tracking-wider text-gray-600 dark:text-gray-400 mt-2 block">
                {slip.bookingId}
              </span>
            </div>
          </div>
        </div>

        {/* Voucher Actions Footer */}
        <div className="bg-gray-50 dark:bg-slate-850 border-t border-gray-100 dark:border-slate-800 px-6 py-4 flex gap-3 justify-end">
          <button
            id="print-slip-btn"
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-755 text-gray-700 dark:text-gray-200 text-xs font-semibold shadow-sm transition-all duration-200 active:scale-95"
          >
            <Printer size={14} />
            <span>Get Pass PDF (Download)</span>
          </button>
          
          <button
            id="done-slip-btn"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-all duration-200 hover:shadow active:scale-95"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
}
