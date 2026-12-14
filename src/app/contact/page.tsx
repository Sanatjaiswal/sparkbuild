"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, Send, CheckCircle2, Calendar } from "lucide-react";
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
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailStatus, setEmailStatus] = useState<{
    emailSent: boolean;
    recipientEmail: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const receiverEmail = siteConfig.email || "mphospital19@gmail.com";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const newMsg = {
      id: Date.now(),
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),
      date: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem("mphospital_messages") || "[]");
      localStorage.setItem("mphospital_messages", JSON.stringify([...existing, newMsg]));
    } catch (storageErr) {
      console.error("Failed to store inquiry locally:", storageErr);
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: newMsg.firstName,
          lastName: newMsg.lastName,
          email: newMsg.email,
          phone: newMsg.phone,
          message: newMsg.message,
          source: "contact",
        }),
      });
      const result = await res.json().catch(() => null);
      if (!res.ok || !result?.success) {
        setErrorMsg(result?.error || "Unable to submit message right now. Please try emailing or calling directly.");
        return;
      }
      setEmailStatus({
        emailSent: Boolean(result.emailSent),
        recipientEmail: result.recipientEmail || receiverEmail,
      });
      setSubmitted(true);
    } catch (err) {
      console.error("Contact send error:", err);
      setEmailStatus({
        emailSent: false,
        recipientEmail: receiverEmail,
      });
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const fullName = `${formData.firstName} ${formData.lastName}`.trim();
  const targetEmail = emailStatus?.recipientEmail || receiverEmail;
  const mailtoSubject = encodeURIComponent(
    `Website Inquiry - ${fullName || "Patient"} (${formData.phone})`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${fullName}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
  );
  const mailtoHref = `mailto:${targetEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
  const whatsappHref = `https://wa.me/917648998668?text=${encodeURIComponent(
    `*Website Inquiry - MP Hospital*\nName: ${fullName}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nMessage: ${formData.message}`
  )}`;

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
      <section className="py-20 bg-neutral-50 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-sky-700 px-3.5 py-1 bg-sky-50 rounded-full border border-sky-200">
                  24x7 Emergency Care
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 leading-tight">
                  We’re Here When You Need Us Most
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed font-normal">
                  Located at 1/1, High Court Road, Beoharbagh, Jabalpur, M.P. Reach out for OPD appointments with Dr. Abhishek Jain, accidental trauma admissions, ambulance services, or cashless TPA guidance.
                </p>
              </div>

              {/* Dr. Abhishek Jain OPD Timing Card */}
              <div className="p-4 rounded-2xl bg-sky-50/70 border-2 border-sky-200 shadow-sm space-y-3">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#008EC7] text-white flex items-center justify-center font-black text-sm shrink-0 shadow-xs">
                    OPD
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-neutral-900">Orthopedic &amp; Trauma OPD Timings (Dr. Abhishek Jain)</h4>
                    <p className="text-[11px] font-bold text-[#008EC7] mt-0.5 mb-0.5">MBBS, MS (Ortho), FIJR (Fellowship in Joint Replacement And Robotics)</p>
                    <p className="text-xs text-neutral-800 font-medium">Mon – Sat: 11:00 AM – 4:00 PM &amp; 7:00 PM – 9:00 PM</p>
                    <p className="text-xs text-neutral-800 font-medium mt-0.5">Sunday: 11:00 AM – 2:00 PM</p>
                    <p className="text-[11px] text-red-600 font-bold mt-0.5">Emergency Trauma &amp; Casualty: 24x7 Available</p>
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

              {/* Contact Cards */}
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Phone className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                      Call Us Directly (24x7 Lines)
                    </h4>
                    <a
                      href={`tel:${siteConfig.phone1Raw}`}
                      className="block text-base font-extrabold text-neutral-900 hover:text-red-600"
                    >
                      {siteConfig.phone1}
                    </a>
                    <a
                      href="tel:+917614037843"
                      className="block text-base font-extrabold text-neutral-900 hover:text-red-600 mt-1"
                    >
                      +91 7614037843
                    </a>
                    <a
                      href={`tel:${siteConfig.phone2Raw}`}
                      className="block text-sm font-bold text-gray-700 hover:text-red-600 mt-1"
                    >
                      {siteConfig.phone2}
                    </a>
                  </div>
                </div>

                <a
                  href={`https://wa.me/917648998668?text=${encodeURIComponent("Hello MP Hospital, I would like to inquire about OPD consultation with Dr. Abhishek Jain.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-2xl bg-white hover:bg-emerald-50/40 border border-neutral-200 hover:border-emerald-500 shadow-sm flex items-start gap-4 transition-all group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <WhatsappIcon className="w-6 h-6 fill-white text-white" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                      Chat on WhatsApp
                    </h4>
                    <span className="block text-base font-extrabold text-neutral-900 group-hover:text-emerald-700">
                      +91 76489-98668
                    </span>
                    <p className="text-[11px] text-emerald-600 font-bold mt-0.5">
                      Direct WhatsApp OPD Assistance
                    </p>
                  </div>
                </a>

                <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#008EC7] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Mail className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                      Send Email
                    </h4>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm font-bold text-neutral-900 hover:text-red-600 break-all"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-br from-red-50/70 via-white to-red-50/30 border-2 border-red-200 shadow-md flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-md">
                    <MapPin className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-black text-red-600 uppercase tracking-wider">
                        Hospital Location &amp; Campus
                      </h4>
                      <span className="text-[10px] font-extrabold text-sky-800 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200">
                        Jabalpur, MP
                      </span>
                    </div>
                    <p className="text-xs text-neutral-900 leading-relaxed font-semibold">
                      {siteConfig.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Interactive Contact Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-12 border border-neutral-200 shadow-xl">
              <h3 className="text-2xl font-black text-neutral-900 mb-2">Send Us a Direct Message</h3>
              <p className="text-xs text-gray-500 mb-8">
                We respond promptly for appointments, emergency admissions, and medical inquiries.
              </p>

              {submitted ? (
                <div className="text-center py-10 space-y-5 animate-in fade-in duration-300">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-sm ${
                      emailStatus?.emailSent
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-sky-100 text-[#008EC7]"
                    }`}
                  >
                    {emailStatus?.emailSent ? (
                      <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
                    ) : (
                      <Mail className="w-9 h-9 stroke-[2.2]" />
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border ${
                        emailStatus?.emailSent
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-amber-50 text-amber-800 border-amber-200"
                      }`}
                    >
                      {emailStatus?.emailSent ? "Email Sent" : "Confirm via Email / WhatsApp"}
                    </span>
                    <h4 className="text-2xl font-bold text-gray-900">
                      {emailStatus?.emailSent
                        ? "Message Sent to Hospital Email!"
                        : "Send Your Message Directly"}
                    </h4>
                    <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                      {emailStatus?.emailSent ? (
                        <>
                          Thank you, <strong>{fullName}</strong>. Your inquiry has been emailed directly to{" "}
                          <strong>{targetEmail}</strong>. Our care desk will reach you at{" "}
                          <strong>{formData.phone}</strong> shortly.
                        </>
                      ) : (
                        <>
                          Thank you, <strong>{fullName}</strong>. Automatic server mail is pending activation—tap below to send this pre-filled message straight to{" "}
                          <strong>{targetEmail}</strong> or on WhatsApp.
                        </>
                      )}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    {!emailStatus?.emailSent && (
                      <a
                        href={mailtoHref}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-extrabold text-xs uppercase tracking-wider shadow-md transition-all active:scale-95"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Send Email ({targetEmail})</span>
                      </a>
                    )}

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full font-extrabold text-xs uppercase tracking-wider shadow-md transition-all active:scale-95"
                    >
                      <WhatsappIcon className="w-4 h-4 fill-white" />
                      <span>Send on WhatsApp</span>
                    </a>

                    <a
                      href="tel:07612626123"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#008EC7] hover:bg-[#0077a8] text-white rounded-full font-extrabold text-xs uppercase tracking-wider shadow-md transition-all active:scale-95"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call Reception (0761-2626123)</span>
                    </a>

                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setEmailStatus(null);
                        setErrorMsg(null);
                        setFormData({
                          firstName: "",
                          lastName: "",
                          email: "",
                          phone: "",
                          message: "",
                        });
                      }}
                      className="w-full sm:w-auto px-6 py-3 border border-neutral-300 hover:bg-neutral-100 text-neutral-700 rounded-full font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                      {errorMsg}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sharma"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="patient@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                        Phone / Mobile *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 76489 98668"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                      Your Message / Health Query *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Describe your symptoms, joint issue, trauma details, or inquiry for Dr. Abhishek Jain..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-red-600/30 transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{loading ? "Sending..." : "Submit Message"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="mt-16 rounded-3xl overflow-hidden shadow-2xl border border-neutral-200 h-[400px]">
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
