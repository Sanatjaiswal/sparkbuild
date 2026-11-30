"use client";

import React from "react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingConsultation from "@/components/ui/FloatingConsultation";
import { siteConfig } from "@/data/siteData";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar />
      <Navbar />

      <section className="bg-neutral-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/40 text-xs font-black uppercase tracking-wider">
            Legal Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Privacy Policy</h1>
          <p className="text-xs text-gray-400">Last updated: July 16, 2025</p>
        </div>
      </section>

      <section className="py-16 bg-white flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-neutral text-gray-700 space-y-8 text-sm leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-black mb-2">1. Introduction</h2>
            <p>
              At MP Hospital &amp; Trauma Centre, we value your trust and are committed to protecting your privacy and medical confidentiality. This Privacy Policy explains how we collect, use, and safeguard your personal information when you visit our website (mphospital.in), request a doctor consultation, or engage with our clinical and surgical healthcare services.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-black mb-2">2. Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Personal &amp; Patient Information:</strong> Name, contact number, email address, age, location, and health symptoms or medical inquiries you provide via appointment, consultation, or contact forms.
              </li>
              <li>
                <strong>Technical Information:</strong> IP address, browser type, device details, and site usage metrics to ensure reliable online booking and fast access.
              </li>
              <li>
                <strong>Cookies:</strong> Session tokens and browsing preferences to deliver a smooth user experience.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-black mb-2">3. How We Use Your Information</h2>
            <p>Your information is used strictly to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Coordinate and confirm OPD doctor appointments with <strong>Dr. Abhishek Jain</strong> and clinical specialists.</li>
              <li>Respond to emergency trauma queries, ambulance requests, and mediclaim / cashless TPA pre-authorizations.</li>
              <li>Comply with clinical governance, patient record maintenance, and Indian healthcare regulatory standards.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-black mb-2">4. Patient Confidentiality &amp; Data Security</h2>
            <p>
              We adhere strictly to medical ethics, patient confidentiality, and the Digital Personal Data Protection (DPDP) Act. We implement electronic, physical, and procedural safeguards to secure patient records, diagnostic data, and personal details against unauthorized access.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-black mb-2">5. Patient Photography &amp; Privacy Protocol</h2>
            <p>
              In accordance with National Medical Commission (NMC) ethical regulations, no identifiable patient photographs, surgical videos, or private medical records are published on our digital platforms without explicit written informed consent. Incidental non-staff persons visible in facility photographs are systematically de-identified via privacy blurring.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-black mb-2">6. Sharing of Information</h2>
            <p>
              We do <strong>not</strong> sell, rent, or trade your personal health data. Information is shared strictly with attending clinical specialists, nursing coordinators, approved cashless insurance / TPA desks (under patient consent), or statutory government health and legal authorities where mandated by law.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-black mb-2">7. Medical Records Retention &amp; Access</h2>
            <p>
              Patient medical records and inpatient case files are securely maintained in accordance with NMC clinical governance guidelines. Certified copies of discharge summaries and diagnostic reports are accessible to the patient or authorized attendant upon formal written application as per statutory timelines.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-black mb-2">8. Contact Us</h2>
            <p>
              For questions regarding this policy or to request data removal, please reach out directly:
            </p>
            <p className="font-semibold text-black">
              Email: {siteConfig.email} <br />
              Phone: {siteConfig.phone1} <br />
              Address: {siteConfig.address}
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingConsultation onOpenConsultation={() => {}} />
    </div>
  );
}

