"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, Calendar } from "lucide-react";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingConsultation from "@/components/ui/FloatingConsultation";
import ConsultationModal from "@/components/ui/ConsultationModal";
import { useCMS } from "@/context/CMSContext";

export default function ContactPage() {
  const { data } = useCMS();
  const siteConfig = data.siteConfig;
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <TopBar />
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      {/* Header Banner */}
      <section className="relative min-h-[360px] sm:min-h-[430px] lg:min-h-[480px] flex items-center justify-center py-16 sm:py-24 bg-[#0B0E14] text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-black/30 z-10" />
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/contact-hospital-night-bg.jpg"
            alt="Contact MP Hospital & Trauma Centre Jabalpur"
            fill
            priority
            className="object-cover object-center opacity-100"
          />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-red-600 text-white text-xs font-black uppercase tracking-wider shadow-md">
            Contact Hospital
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
            Get In Touch With <span className="text-red-400">MP Hospital</span>
          </h1>
          <p className="text-base text-white/95 font-medium drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
            MP Hospital &amp; Trauma Centre – 24x7 Emergency Line: 0761-2626123, OPD Appointments &amp; Trauma Resuscitation in Jabalpur.
          </p>
        </div>
      </section>

      {/* Contact Content Grid */}
      <section className="py-16 sm:py-20 bg-neutral-50 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: OPD Info, Location & Overview */}
            <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-sky-700 px-3.5 py-1 bg-sky-50 rounded-full border border-sky-200">
                  24x7 Emergency Care
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 leading-tight">
                  We’re Here When You Need Us Most
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed font-normal">
                  Located at 1/1, High Court Road, Beoharbagh, Jabalpur, M.P. Reach out directly via phone, WhatsApp, or email for OPD appointments with Dr. Abhishek Jain, accidental trauma admissions, ambulance services, or cashless TPA guidance.
                </p>
              </div>

              {/* Dr. Abhishek Jain OPD Timing Card */}
              <div className="p-5 rounded-2xl bg-sky-50/70 border-2 border-sky-200 shadow-sm space-y-3.5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#008EC7] text-white flex items-center justify-center font-black text-sm shrink-0 shadow-xs">
                    OPD
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-neutral-900">
                      Orthopedic &amp; Trauma OPD Timings (Dr. Abhishek Jain)
                    </h4>
                    <p className="text-[11px] font-bold text-[#008EC7] mt-0.5 mb-0.5">
                      MBBS, MS (Ortho), FIJR (Fellowship in Joint Replacement And Robotics)
                    </p>
                    <p className="text-xs text-neutral-800 font-medium">
                      Mon – Sat: 11:00 AM – 4:00 PM &amp; 7:00 PM – 9:00 PM
                    </p>
                    <p className="text-xs text-neutral-800 font-medium mt-0.5">
                      Sunday: 11:00 AM – 2:00 PM
                    </p>
                    <p className="text-[11px] text-red-600 font-bold mt-0.5">
                      Emergency Trauma &amp; Casualty: 24x7 Available
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setConsultationOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#008EC7] hover:bg-[#0077a8] text-white font-extrabold text-xs uppercase tracking-wider shadow-sm transition-all active:scale-95 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book OPD Appointment</span>
                </button>
              </div>

              {/* Hospital Location Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-red-50/70 via-white to-red-50/30 border-2 border-red-200 shadow-md flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-md">
                  <MapPin className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-black text-red-600 uppercase tracking-wider">
                      Hospital Location &amp; Campus
                    </h4>
                    <span className="text-[10px] font-extrabold text-sky-800 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200">
                      Jabalpur, MP
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-900 leading-relaxed font-semibold">
                    {siteConfig.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Direct Helplines + Interactive Map */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              {/* Contact Channels Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Phone className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                      24x7 Helplines
                    </h4>
                    <a
                      href={`tel:${siteConfig.phone1Raw}`}
                      className="block text-sm font-extrabold text-neutral-900 hover:text-red-600 mt-0.5"
                    >
                      {siteConfig.phone1}
                    </a>
                    <a
                      href="tel:+917614037843"
                      className="block text-sm font-extrabold text-neutral-900 hover:text-red-600 mt-0.5"
                    >
                      +91 7614037843
                    </a>
                    <a
                      href={`tel:${siteConfig.phone2Raw}`}
                      className="block text-xs font-bold text-gray-700 hover:text-red-600 mt-0.5"
                    >
                      {siteConfig.phone2}
                    </a>
                  </div>
                </div>

                <a
                  href={`https://wa.me/917648998668?text=${encodeURIComponent(
                    "Hello MP Hospital, I would like to inquire about OPD consultation with Dr. Abhishek Jain."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-white hover:bg-emerald-50/40 border border-neutral-200 hover:border-emerald-500 shadow-sm flex items-start gap-3.5 transition-all group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                    <WhatsappIcon className="w-5 h-5 fill-white text-white" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                      WhatsApp Desk
                    </h4>
                    <span className="block text-sm font-extrabold text-neutral-900 group-hover:text-emerald-700 mt-0.5">
                      +91 76489-98668
                    </span>
                    <p className="text-[11px] text-emerald-600 font-bold mt-0.5">
                      Direct OPD Chat
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="p-4 rounded-2xl bg-white hover:bg-sky-50/40 border border-neutral-200 hover:border-[#008EC7] shadow-sm flex items-start gap-3.5 transition-all group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#008EC7] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                      Send Email
                    </h4>
                    <span className="block text-xs sm:text-sm font-extrabold text-neutral-900 group-hover:text-[#008EC7] break-all mt-0.5">
                      {siteConfig.email}
                    </span>
                    <p className="text-[11px] text-[#008EC7] font-bold mt-0.5">
                      Tap to Email Us
                    </p>
                  </div>
                </a>
              </div>

              {/* Embedded Google Map */}
              <div className="rounded-3xl overflow-hidden shadow-xl border border-neutral-200 flex-1 min-h-[360px] lg:min-h-[380px] bg-white">
                <iframe
                  src={siteConfig.googleMapsUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="MP Hospital & Trauma Centre Jabalpur Location"
                />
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
