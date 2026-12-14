"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { X, Phone, Clock, MapPin, ShieldCheck, Stethoscope, Sparkles } from "lucide-react";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function ConsultationModal({
  isOpen,
  onClose,
  defaultService,
}: ConsultationModalProps) {
  const [mounted, setMounted] = React.useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock background body scroll when consultation modal is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-lg max-h-[92vh] my-auto flex flex-col bg-white rounded-3xl shadow-2xl overflow-hidden border border-neutral-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner */}
        <div className="bg-[#008EC7] px-5 sm:px-6 py-4 text-white flex items-center justify-between border-b-4 border-red-600 shrink-0">
          <div>
            <span className="inline-block bg-white text-[#008EC7] text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full mb-1 shadow-xs tracking-wider">
              MP Hospital &amp; Trauma Centre
            </span>
            <h3 className="text-base sm:text-lg font-black text-white">Direct OPD Booking &amp; Helpline</h3>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-sky-100 p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-left">
          {/* Notice Card */}
          <div className="bg-sky-50/80 rounded-2xl p-4 border border-sky-200 space-y-2">
            <div className="flex items-center gap-2 text-sky-800">
              <Sparkles className="w-4 h-4 text-[#008EC7] shrink-0" />
              <span className="text-xs font-black uppercase tracking-wider">Zero Waiting • Direct Booking</span>
            </div>
            <p className="text-xs text-neutral-800 leading-relaxed font-medium">
              OPD slot confirmation aur official token ke liye hamare hospital reception desk par seedha call karein. Hamari team turant aapka slot confirm karegi.
            </p>
            {defaultService && (
              <div className="pt-1 flex items-center gap-1.5 text-[11px] font-bold text-sky-900">
                <Stethoscope className="w-3.5 h-3.5 text-[#008EC7]" />
                <span>Specialty: {defaultService}</span>
              </div>
            )}
          </div>

          {/* Direct Call Helplines (Primary Call-To-Action) */}
          <div className="space-y-2.5">
            <p className="text-[11px] font-black uppercase text-gray-500 tracking-wider">
              Tap to Call Reception Desk Directly:
            </p>

            {/* Primary Main Number Highlighted */}
            <a
              href="tel:+917648998668"
              className="w-full flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white shadow-lg shadow-emerald-700/30 transition-all active:scale-[0.98] group border-2 border-emerald-400/60 ring-2 ring-emerald-500/30"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0 shadow-inner">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-amber-400 text-neutral-950 px-2 py-0.5 rounded-full shadow-xs">
                      ⭐ Main Number
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-100">Direct Helpline</span>
                  </div>
                  <div className="text-lg sm:text-xl font-black text-white tracking-wide mt-0.5">+91 76489-98668</div>
                </div>
              </div>
              <span className="text-xs font-black bg-white text-emerald-800 px-3.5 py-2 rounded-full shadow-md group-hover:bg-emerald-50 uppercase tracking-wider">
                Call Now →
              </span>
            </a>

            <a
              href="tel:07612626123"
              className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-[#008EC7] hover:bg-[#0077a8] text-white shadow-md transition-all active:scale-[0.98] group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-sky-100">Reception Desk (Landline)</div>
                  <div className="text-base sm:text-lg font-black text-white">0761-2626123</div>
                </div>
              </div>
              <span className="text-xs font-bold bg-white text-[#008EC7] px-3 py-1.5 rounded-full shadow-xs group-hover:bg-sky-50">
                Call Now →
              </span>
            </a>

            <a
              href="tel:+917614037843"
              className="w-full flex items-center justify-between p-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border border-neutral-300 transition-all active:scale-[0.98]"
            >
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-neutral-600" />
                <span className="text-xs font-bold">Alternate Desk: +91 7614037843</span>
              </div>
              <span className="text-[11px] font-extrabold text-[#008EC7]">Call →</span>
            </a>
          </div>

          {/* OPD Schedule Card */}
          <div className="bg-neutral-50 rounded-2xl p-4 border border-neutral-200 space-y-2 text-xs">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 font-black text-neutral-900 text-xs uppercase tracking-wider">
                <Clock className="w-4 h-4 text-red-600" />
                <span>Dr. Abhishek Jain OPD Timings</span>
              </div>
              <p className="text-[11px] font-bold text-[#008EC7] pl-6">
                MBBS, MS (Ortho), FIJR (Fellowship in Joint Replacement And Robotics)
              </p>
            </div>
            <div className="space-y-1.5 text-neutral-700 font-medium pt-1">
              <div className="flex justify-between border-b border-neutral-200 pb-1">
                <span className="text-neutral-600">Mon – Sat (Morning):</span>
                <span className="font-bold text-neutral-900">11:00 AM – 4:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-neutral-200 pb-1">
                <span className="text-neutral-600">Mon – Sat (Evening):</span>
                <span className="font-bold text-neutral-900">7:00 PM – 9:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-neutral-200 pb-1">
                <span className="text-neutral-600">Sunday OPD:</span>
                <span className="font-bold text-neutral-900">11:00 AM – 2:00 PM</span>
              </div>
              <div className="flex justify-between pt-0.5 text-red-600 font-bold">
                <span>Trauma &amp; Casualty:</span>
                <span>24x7 Round-the-Clock</span>
              </div>
            </div>
          </div>

          {/* Hospital Address */}
          <div className="flex items-start gap-2.5 text-xs text-neutral-600 bg-neutral-50 p-3 rounded-xl border border-neutral-200">
            <MapPin className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-neutral-900">Hospital Location: </span>
              1/1, High Court Road, Beoharbagh, Jabalpur, M.P.
            </div>
          </div>

          {/* Medicolegal Advisory */}
          <div className="p-3 bg-neutral-100/90 rounded-xl border border-neutral-200 text-[10.5px] text-neutral-600 leading-relaxed flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p>
              <strong className="text-neutral-800">Medicolegal Notice:</strong> Telephone inquiry and token coordination is for OPD scheduling only and does not constitute a doctor-patient relationship, diagnosis, or emergency triage. For accidental trauma or acute emergencies, report directly to our 24x7 Casualty.
            </p>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-full py-3 bg-neutral-900 hover:bg-black text-white rounded-full font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
