"use client";

import React, { useState } from "react";
import Image from "next/image";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ConsultationModal from "@/components/ui/ConsultationModal";
import FloatingConsultation from "@/components/ui/FloatingConsultation";
import { careerJobs, CareerJob } from "@/data/siteData";
import { CheckCircle2, Briefcase, MapPin, ArrowRight, X, Check, Mail } from "lucide-react";
import { WhatsappIcon } from "@/components/ui/SocialIcons";

export default function CareersPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [activeJob, setActiveJob] = useState<CareerJob | null>(null);
  const [appData, setAppData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    portfolioUrl: "",
    coverNote: "",
  });
  const [appSubmitted, setAppSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [careerEmailSent, setCareerEmailSent] = useState(false);

  const handleApply = (job: CareerJob) => {
    setActiveJob(job);
    setAppSubmitted(false);
    setCareerEmailSent(false);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const apps = JSON.parse(localStorage.getItem("mphospital_applications") || "[]");
      apps.push({
        ...appData,
        jobId: activeJob?.id,
        jobTitle: activeJob?.title,
        date: new Date().toISOString(),
      });
      localStorage.setItem("mphospital_applications", JSON.stringify(apps));
    } catch (err) {
      console.error(err);
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: appData.firstName,
          lastName: appData.lastName,
          email: appData.email,
          phone: appData.phone,
          message: appData.coverNote || "Application submitted via MP Hospital Careers page.",
          jobTitle: activeJob?.title,
          portfolioUrl: appData.portfolioUrl,
          source: "career",
        }),
      });
      const result = await res.json().catch(() => null);
      setCareerEmailSent(Boolean(res.ok && result?.emailSent));
    } catch (err) {
      console.error("Career email dispatch error:", err);
      setCareerEmailSent(false);
    } finally {
      setSubmitting(false);
      setAppSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar />
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      {/* Hero Header */}
      <section className="bg-neutral-900 text-white py-20 sm:py-24 relative overflow-hidden flex items-center justify-center">
        {/* Soft, balanced light overlay - dark blur reduced so hospital photos are bright & clearly visible */}
        <div className="absolute inset-0 bg-black/30 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25 z-10" />
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/medical-team.jpg"
            alt="MP Hospital Careers"
            fill
            priority
            className="object-cover opacity-95 scale-105"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center max-w-3xl space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-red-600 text-white text-xs font-black uppercase tracking-wider shadow-md">
            Careers at MP Hospital
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
            Heal With Compassion – <span className="text-sky-400">Grow With Us</span>
          </h1>
          <p className="text-base text-white/95 font-medium drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
            Join MP Hospital &amp; Trauma Centre in Jabalpur. Shape the future of trauma care, nursing excellence, and orthopedic surgical support.
          </p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-black uppercase tracking-wider text-sky-700 px-3 py-1 bg-sky-50 rounded-full border border-sky-200">
                Healing With Clinical Excellence
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-black leading-tight">
                Why Build Your Healthcare Career With Us
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                At MP Hospital &amp; Trauma Centre, you’re more than an employee — you are a life-saver and care partner. We value your clinical skills, prioritize continuous learning, and foster a culture of medical excellence.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "Collaborative, patient-first multidisciplinary medical team",
                  "Competitive healthcare compensation and performance bonuses",
                  "Clean, well-equipped OTs & Trauma ICU",
                  "Continuous medical education (CME) and clinical skill workshops",
                  "Respectful, transparent, and ethical hospital work environment",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-sky-100 text-[#008EC7] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                    <span className="text-sm font-semibold text-gray-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-neutral-200 aspect-[4/3] bg-neutral-900">
                <Image
                  src="/images/medical-team.jpg"
                  alt="MP Hospital Medical Team"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Roles Section */}
      <section className="py-20 bg-neutral-100 border-t border-neutral-200 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-300 text-xs font-black uppercase tracking-wider">
              We&apos;re Hiring
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-black tracking-tight">
              Open Hospital Positions
            </h2>
            <p className="text-sm text-gray-600">
              Explore opportunities for doctors, ICU nursing staff, OT technicians, and healthcare professionals in Jabalpur.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {careerJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-3xl p-8 border border-neutral-200 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-neutral-100 text-xs font-bold text-gray-700">
                      {job.type}
                    </span>
                    <Briefcase className="w-5 h-5 text-neutral-400 group-hover:text-black transition-colors" />
                  </div>

                  <h3 className="text-2xl font-black text-black group-hover:text-amber-600 transition-colors">
                    {job.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                    <MapPin className="w-4 h-4 text-black" />
                    <span>{job.location}</span>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed font-normal">
                    {job.description}
                  </p>

                  <div className="pt-2">
                    <h5 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                      Key Qualifications
                    </h5>
                    <ul className="space-y-1.5 text-xs text-gray-700">
                      {job.requirements.map((req, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#008EC7] mt-1.5 shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-neutral-100">
                  <button
                    onClick={() => handleApply(job)}
                    className="w-full py-3 rounded-full bg-neutral-900 hover:bg-red-600 text-white font-extrabold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span>Apply for Role</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form Modal */}
      {activeJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in"
          onClick={() => setActiveJob(null)}
        >
          <div
            className="relative w-full max-w-lg max-h-[92vh] flex flex-col bg-white rounded-3xl shadow-2xl overflow-hidden border border-neutral-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#111111] px-5 sm:px-6 py-4 sm:py-5 text-white flex items-center justify-between border-b-4 border-red-600 shrink-0">
              <div>
                <span className="text-[11px] font-bold text-sky-400 uppercase tracking-wider">
                  Job Application
                </span>
                <h3 className="text-lg sm:text-xl font-bold">{activeJob.title}</h3>
              </div>
              <button
                onClick={() => setActiveJob(null)}
                className="text-gray-400 hover:text-white p-1 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto">
              {appSubmitted ? (
                <div className="text-center py-8 space-y-5 animate-in fade-in duration-300">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
                  </div>
                  <div className="space-y-1">
                    <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-black uppercase tracking-wider border border-emerald-200">
                      Application Received
                    </span>
                    <h4 className="text-2xl font-bold text-gray-900">Application Submitted!</h4>
                    <p className="text-sm text-gray-600 max-w-sm mx-auto">
                      Thank you, <strong>{appData.firstName} {appData.lastName}</strong>. Our HR and clinical administration team will review your profile for <strong>{activeJob.title}</strong> and reach out to you shortly.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    {!careerEmailSent && (
                      <a
                        href={`mailto:mphospital19@gmail.com?subject=${encodeURIComponent(
                          `Job Application (${activeJob.title}) - ${appData.firstName} ${appData.lastName}`
                        )}&body=${encodeURIComponent(
                          `Position: ${activeJob.title}\nApplicant: ${appData.firstName} ${appData.lastName}\nPhone: ${appData.phone}\nEmail: ${appData.email}\nResume/Link: ${appData.portfolioUrl || "Not provided"}\nExperience Note: ${appData.coverNote || "Not provided"}`
                        )}`}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-extrabold text-xs uppercase tracking-wider shadow-md transition-all active:scale-95"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Send via Email</span>
                      </a>
                    )}

                    <a
                      href={`https://wa.me/917648998668?text=${encodeURIComponent(
                        `*New Job Application - MP Hospital*\nPosition: ${activeJob.title}\nApplicant: ${appData.firstName} ${appData.lastName}\nPhone: ${appData.phone}\nEmail: ${appData.email}\nResume/Link: ${appData.portfolioUrl || "Not provided"}\nExperience Note: ${appData.coverNote || "Not provided"}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full font-extrabold text-xs uppercase tracking-wider shadow-md transition-all active:scale-95"
                    >
                      <WhatsappIcon className="w-4 h-4 fill-white text-white" />
                      <span>Send to HR WhatsApp</span>
                    </a>

                    <button
                      onClick={() => setActiveJob(null)}
                      className="w-full sm:w-auto px-6 py-3 border border-neutral-300 hover:bg-neutral-100 text-neutral-700 rounded-full font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4 text-left">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={appData.firstName}
                        onChange={(e) => setAppData({ ...appData, firstName: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008EC7] focus:border-[#008EC7]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={appData.lastName}
                        onChange={(e) => setAppData({ ...appData, lastName: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008EC7] focus:border-[#008EC7]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={appData.email}
                      onChange={(e) => setAppData({ ...appData, email: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008EC7] focus:border-[#008EC7]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Phone / Mobile *
                    </label>
                    <input
                      type="tel"
                      required
                      value={appData.phone}
                      onChange={(e) => setAppData({ ...appData, phone: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008EC7] focus:border-[#008EC7]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Portfolio / Resume Link or Drive URL
                    </label>
                    <input
                      type="url"
                      placeholder="https://drive.google.com/... or LinkedIn"
                      value={appData.portfolioUrl}
                      onChange={(e) => setAppData({ ...appData, portfolioUrl: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008EC7] focus:border-[#008EC7]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Brief Experience Note
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Years of experience, hospital/clinical background, specialties..."
                      value={appData.coverNote}
                      onChange={(e) => setAppData({ ...appData, coverNote: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008EC7] focus:border-[#008EC7]"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm uppercase tracking-wider shadow-md transition-all disabled:opacity-50 cursor-pointer"
                    >
                      {submitting ? "Sending Application..." : "Submit Application"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
      <FloatingConsultation onOpenConsultation={() => setConsultationOpen(true)} />
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />
    </div>
  );
}

