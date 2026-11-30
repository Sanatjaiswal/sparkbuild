"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Sparkles, Phone, Clock, MapPin, Stethoscope, ShieldCheck, FileText } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingConsultation from "@/components/ui/FloatingConsultation";
import ConsultationModal from "@/components/ui/ConsultationModal";

export default function AppointmentLetterPage() {
  const [modalOpen, setModalOpen] = useState(false);

  const scrollToBooking = () => {
    const el = document.getElementById("booking-desk");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <TopBar />
      <Navbar onOpenConsultation={() => setModalOpen(true)} />

      {/* Hero Banner */}
      <section className="relative py-20 sm:py-24 bg-neutral-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent z-10" />
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/orthopadic-rehab.jpg"
            alt="Doctor OPD Appointment"
            fill
            priority
            className="object-cover opacity-90 scale-105"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center max-w-3xl space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-red-600 text-white text-xs font-black uppercase tracking-wider shadow-md">
            Direct OPD &amp; Emergency Booking
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
            Doctor OPD Consultation Desk
          </h1>
          <p className="text-sm sm:text-base text-gray-200 font-normal leading-relaxed max-w-2xl mx-auto drop-shadow-md">
            Directly connect with MP Hospital &amp; Trauma Centre reception to confirm your doctor appointment slot with zero online waiting.
          </p>
        </div>
      </section>

      {/* Benefits & Direct Booking Section */}
      <section className="py-16 sm:py-20 bg-neutral-50 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
            {/* Left: Why Book at MP Hospital */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-black uppercase tracking-wider text-sky-700 px-3.5 py-1 bg-sky-50 rounded-full border border-sky-200">
                  Why MP Hospital?
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 leading-tight">
                  Trusted Orthopadic &amp; Trauma Care
                </h2>
                <p className="text-sm text-gray-700 leading-relaxed font-normal">
                  Whether you are suffering from chronic knee stiffness, joint arthritis, ligament tear, or need immediate accidental fracture care, our specialist team ensures zero waiting time and precise diagnostic evaluation.
                </p>
              </div>

              <div className="space-y-3.5">
                {[
                  "Consultation with Dr. Abhishek Jain (MBBS, MS (Ortho), FIJR (Fellowship in Joint Replacement and Robotics))",
                  "State-of-the-art digital X-ray and in-house diagnostic pathology",
                  "Sterile well-equipped operation theatres with HEPA filtration",
                  "24x7 emergency trauma ICU & round-the-clock ALS ambulance availability",
                  "Cashless mediclaim, corporate health insurance, and dedicated TPA desk",
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-white border border-neutral-200 shadow-xs flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-semibold text-gray-800">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Emergency Banner */}
              <div className="p-5 rounded-2xl bg-[#008EC7] text-white space-y-2 border-2 border-sky-400 shadow-md">
                <div className="flex items-center gap-2 text-white">
                  <Sparkles className="w-4 h-4 text-white" />
                  <span className="text-xs font-black uppercase tracking-wider">Emergency Line</span>
                </div>
                <h4 className="text-base font-black text-white">24x7 Trauma Casualty Helpline</h4>
                <p className="text-xs text-sky-50">
                  For critical trauma, road accidents, or ambulance dispatch, call 0761-2626123, +91 7614037843, or +91 76489-98668 immediately.
                </p>
              </div>
            </div>

            {/* Right: Direct Phone Booking Desk */}
            <div id="booking-desk" className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-neutral-200 shadow-xl space-y-6 scroll-mt-24">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-black uppercase tracking-wider border border-emerald-200 mb-2">
                  Direct OPD Booking Desk
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-neutral-900">
                  Call Hospital Reception to Confirm Slot
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                  Avoid online waiting. Call our reception desk directly to receive an official OPD token and guaranteed doctor consultation time.
                </p>
              </div>

              {/* Direct Call Helplines */}
              <div className="space-y-3 pt-2">
                {/* Primary Main Number Highlighted */}
                <a
                  href="tel:+917648998668"
                  className="flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white shadow-lg shadow-emerald-700/30 transition-all active:scale-[0.98] group border-2 border-emerald-400/60 ring-2 ring-emerald-500/30"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0 shadow-inner">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-black uppercase tracking-wider bg-amber-400 text-neutral-950 px-2 py-0.5 rounded-full shadow-xs">
                          ⭐ Main Number
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-100">Primary Hospital Line</span>
                      </div>
                      <div className="text-xl sm:text-2xl font-black text-white tracking-wide mt-0.5">+91 76489-98668</div>
                    </div>
                  </div>
                  <span className="text-xs font-black bg-white text-emerald-800 px-4 py-2 rounded-full shadow-md group-hover:bg-emerald-50 uppercase tracking-wider">
                    Call Now →
                  </span>
                </a>

                <a
                  href="tel:07612626123"
                  className="flex items-center justify-between p-4 rounded-2xl bg-[#008EC7] hover:bg-[#0077a8] text-white shadow-md transition-all active:scale-[0.98] group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-sky-100">Reception Desk (Landline)</div>
                      <div className="text-lg sm:text-xl font-black text-white">0761-2626123</div>
                    </div>
                  </div>
                  <span className="text-xs font-bold bg-white text-[#008EC7] px-4 py-2 rounded-full shadow-xs group-hover:bg-sky-50">
                    Call Now →
                  </span>
                </a>

                <a
                  href="tel:+917614037843"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border border-neutral-300 transition-all active:scale-[0.98]"
                >
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-neutral-600" />
                    <span className="text-xs font-bold">Alternate Desk Helpline: +91 7614037843</span>
                  </div>
                  <span className="text-xs font-extrabold text-[#008EC7]">Call →</span>
                </a>
              </div>

              {/* OPD Schedule Table */}
              <div className="bg-neutral-50 rounded-2xl p-5 border border-neutral-200 space-y-3">
                <div className="flex items-center gap-2 text-xs font-black text-neutral-900 uppercase tracking-wider">
                  <Clock className="w-4 h-4 text-red-600" />
                  <span>OPD Consultation Schedule (Dr. Abhishek Jain &amp; Specialists)</span>
                </div>
                <div className="space-y-2 text-xs text-neutral-700">
                  <div className="flex justify-between border-b border-neutral-200 pb-1.5">
                    <span className="font-medium text-neutral-600">Monday – Saturday (Morning):</span>
                    <span className="font-bold text-neutral-900">11:00 AM – 4:00 PM</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-200 pb-1.5">
                    <span className="font-medium text-neutral-600">Monday – Saturday (Evening):</span>
                    <span className="font-bold text-neutral-900">7:00 PM – 9:00 PM</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-200 pb-1.5">
                    <span className="font-medium text-neutral-600">Sunday OPD:</span>
                    <span className="font-bold text-neutral-900">11:00 AM – 2:00 PM</span>
                  </div>
                  <div className="flex justify-between pt-0.5 text-red-600 font-bold">
                    <span>Emergency Trauma &amp; Casualty:</span>
                    <span>24x7 Round-the-Clock Open</span>
                  </div>
                </div>
              </div>

              {/* Patient Checklist */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2 text-xs text-amber-950">
                <div className="flex items-center gap-1.5 font-bold text-amber-900">
                  <FileText className="w-4 h-4 text-amber-700" />
                  <span>What to Bring on Consultation Day:</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-[11px] text-amber-900/90 font-medium pl-1">
                  <li>Previous X-ray, MRI, CT scan, and blood investigation reports (if any)</li>
                  <li>Current prescription list and ongoing medications</li>
                  <li>Government photo ID (Aadhaar card) for hospital OPD record</li>
                  <li>Health insurance / Mediclaim card for cashless TPA desk assistance</li>
                </ul>
              </div>

              {/* Hospital Location */}
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs">
                <MapPin className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-neutral-900">MP Hospital &amp; Trauma Centre</div>
                  <div className="text-neutral-600 mt-0.5">1/1, High Court Road, Beoharbagh, Jabalpur, Madhya Pradesh</div>
                  <div className="text-[11px] text-sky-800 font-semibold mt-1">Landmark: Near High Court / Beoharbagh Junction</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
      <FloatingConsultation onOpenConsultation={() => setModalOpen(true)} />
      <ConsultationModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
