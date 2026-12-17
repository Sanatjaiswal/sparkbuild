"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Calendar, Phone, Eye, Target, Heart } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingConsultation from "@/components/ui/FloatingConsultation";
import ConsultationModal from "@/components/ui/ConsultationModal";

export default function AboutPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      {/* Page Header Banner */}
      <section className="relative py-20 sm:py-24 bg-neutral-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent z-10" />
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/emergency-ambulance.jpg"
            alt="About MP Hospital"
            fill
            priority
            className="object-cover opacity-90 scale-105"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center max-w-3xl space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-red-600 text-white text-xs font-black uppercase tracking-wider shadow-md">
            About Us
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
            Healing With Purpose, <span className="text-red-400">Backed by Trust</span>
          </h1>
          <p className="text-base text-white/95 font-medium drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
            MP Hospital &amp; Trauma Centre – Transforming Orthopedic, Trauma &amp; Critical Care in Jabalpur.
          </p>
        </div>
      </section>

      {/* Main Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-black uppercase tracking-wider text-sky-700">
                Premier Healthcare Institution
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 leading-tight">
                Orthopedic Excellence &amp; 24x7 Trauma Resuscitation
              </h2>
              <p className="text-base text-gray-700 leading-relaxed font-normal">
                Established with a legacy of surgical excellence, MP Hospital and Trauma Centre has been a beacon of surgical hope and trauma recovery across Jabalpur and the greater Mahakoshal region.
              </p>
              <p className="text-base text-gray-700 leading-relaxed font-normal">
                Under the clinical leadership of Dr. Abhishek Jain (MBBS, MS (Ortho), FIJR – Fellowship in Joint Replacement And Robotics, Senior Orthopedic Surgeon &amp; Sports Injury Specialist), MP Hospital provides comprehensive services in complex accidental polytrauma, minimally invasive total knee and hip surgeries, 4K arthroscopic reconstructions, spine surgery, and intensive critical care.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => setConsultationOpen(true)}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#008EC7] hover:bg-[#0077a8] text-white font-extrabold text-sm uppercase tracking-wider shadow-md shadow-sky-600/20 transition-all active:scale-95 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-neutral-200 aspect-[16/9] w-full bg-neutral-100">
                <Image
                  src="/images/mp-hospital-building.jpg"
                  alt="MP Hospital and Trauma Centre Building"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="mt-3.5 bg-white p-3.5 sm:p-4 rounded-2xl shadow-lg border border-neutral-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-6 h-6 text-red-600 stroke-[2.2] shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-neutral-900">24x7 Emergency Care</h4>
                    <p className="text-xs text-neutral-500 font-medium">Beoharbagh, Jabalpur (M.P.)</p>
                  </div>
                </div>
                <span className="text-xs font-black text-red-600 bg-red-50 border border-red-200 px-3 py-1 rounded-full">
                  24x7 Trauma Resuscitation
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Big Numbers & Stats */}
      <section className="py-16 bg-[#008EC7] text-white border-y border-sky-400 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-sky-200/50">
            <div className="space-y-3 pt-6 md:pt-0">
              <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">Excellence</span>
              <h3 className="text-lg font-black text-white">Surgical Mastery</h3>
              <p className="text-xs text-sky-50 max-w-xs mx-auto leading-relaxed">
                Comprehensive orthopedic, joint reconstruction, and accidental trauma operations completed with infection-free outcomes.
              </p>
            </div>

            <div className="space-y-3 pt-6 md:pt-0 md:pl-6">
              <span className="text-5xl font-black text-white font-mono">99%+</span>
              <h3 className="text-lg font-black text-white">Patient Satisfaction</h3>
              <p className="text-xs text-sky-50 max-w-xs mx-auto leading-relaxed">
                Reflecting our dedicated nursing care, transparent billing, Cashless Mediclaim / TPA support, and rapid patient recovery.
              </p>
            </div>

            <div className="space-y-3 pt-6 md:pt-0 md:pl-6">
              <span className="text-5xl font-bold text-white font-mono tracking-wider">24x7</span>
              <h3 className="text-lg font-black text-white">Emergency Commitment</h3>
              <p className="text-xs text-sky-50 max-w-xs mx-auto leading-relaxed">
                Round-the-clock emergency casualty, standby surgeons, ICU ventilators, and ALS ambulance ready to respond at any minute.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Values */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-sky-50 border border-sky-300 text-[#008ec7] text-xs font-black uppercase tracking-wider shadow-xs">
              Core Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight">
              Vision, Mission &amp; Values
            </h2>
            <p className="text-sm text-gray-600">
              The ethical medical principles that guide our clinical practice, patient care, and surgical standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm hover:shadow-xl hover:border-sky-400 transition-all flex flex-col justify-between group">
              <div className="space-y-4">
                <Eye className="w-8 h-8 text-sky-600 stroke-[2.2] group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-neutral-900">Our Vision</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  To be Central India’s premier centre of excellence in orthopedics, joint reconstruction, and emergency trauma resuscitation, setting global benchmarks in patient safety.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm hover:shadow-xl hover:border-[#008EC7] transition-all flex flex-col justify-between group">
              <div className="space-y-4">
                <Target className="w-8 h-8 text-red-600 stroke-[2.2] group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-neutral-900">Our Mission</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  To save lives during critical trauma emergencies and eliminate joint pain through well-equipped surgical technology, skilled specialists, and compassionate, accessible care.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm hover:shadow-xl hover:border-sky-400 transition-all flex flex-col justify-between group">
              <div className="space-y-4">
                <Heart className="w-8 h-8 text-sky-600 stroke-[2.2] group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-neutral-900">Our Values</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Uncompromising surgical asepsis, ethical transparency, patient empathy, and rapid mobility rehabilitation so every patient walks out with renewed confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Foundation: What Drives Us */}
      <section className="py-20 bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm rounded-3xl overflow-hidden shadow-xl border border-neutral-200 bg-white">
                <div className="relative aspect-[3/4] w-full bg-white overflow-hidden">
                  <Image
                    src="/images/dr-abhishek-jain.jpg?v=2"
                    alt="Dr. Abhishek Jain - Director & Senior Orthopedic Surgeon"
                    fill
                    sizes="(max-width: 1024px) 90vw, 384px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-4 sm:p-5 bg-neutral-50 border-t border-neutral-200 text-center space-y-1">
                  <h3 className="text-lg font-black text-neutral-900">
                    Dr. Abhishek Jain
                  </h3>
                  <p className="text-xs font-extrabold text-[#008EC7] uppercase tracking-wider">
                    Director &amp; Senior Orthopedic Surgeon
                  </p>
                  <p className="text-[11px] font-semibold text-neutral-600 leading-snug">
                    MBBS, MS (Ortho), FIJR (Fellowship in Joint Replacement And Robotics)
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-black uppercase tracking-wider text-sky-700">
                CLINICAL LEADERSHIP
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 leading-tight">
                What Drives Us
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                At MP Hospital &amp; Trauma Centre, every life entrusted to us receives rapid clinical intervention and personalized attention. Guided by Dr. Abhishek Jain, our multidisciplinary team of surgeons, intensivists, anesthesiologists, and rehabilitation therapists work tirelessly to deliver positive clinical outcomes.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "Senior Orthopedic Surgeon & Trauma Specialist on site",
                  "Sterile well-equipped operation theatres with strict infection-control protocols",
                  "24x7 Emergency Casualty & Well-Equipped Life Support (ALS) Ambulance",
                  "Full cashless insurance, corporate mediclaim, and TPA pre-authorization support",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0" />
                    <span className="text-sm font-semibold text-gray-800">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm uppercase tracking-wider transition-all shadow-md shadow-red-600/25"
                >
                  <span>Connect With Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingConsultation onOpenConsultation={() => setConsultationOpen(true)} />
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />
    </div>
  );
}
