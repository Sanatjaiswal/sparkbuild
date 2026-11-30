"use client";

import React from "react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingConsultation from "@/components/ui/FloatingConsultation";
import { siteConfig } from "@/data/siteData";

export default function TermsConditionPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar />
      <Navbar />

      <section className="bg-neutral-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/40 text-xs font-black uppercase tracking-wider">
            Terms of Service
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Terms &amp; Conditions</h1>
          <p className="text-xs text-gray-400">Last updated: July 16, 2025</p>
        </div>
      </section>

      <section className="py-16 bg-white flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-neutral text-gray-700 space-y-8 text-sm leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-black mb-2">1. Acceptance of Terms</h2>
            <p>
              Welcome to MP Hospital &amp; Trauma Centre, Jabalpur. By accessing or using our website, requesting appointments, or utilizing our clinical services, you agree to comply with and be bound by these Terms and Conditions. Please review them carefully.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-black mb-2">2. Clinical Services &amp; Medical Consultations</h2>
            <p>
              MP Hospital provides specialized orthopedic surgery, surgical (TKR/THR), accidental polytrauma resuscitation, 4K arthroscopy, sports injury rehabilitation, and 24x7 emergency ICU care under <strong>Dr. Abhishek Jain</strong> and attending clinical specialists. Online appointment bookings are subject to OPD schedule confirmation and clinical triage.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-black mb-2">3. Emergency Medical Disclaimer &amp; Doctor-Patient Relationship</h2>
            <p>
              Information on this website is provided solely for general educational awareness and appointment coordination. It does not establish a formal doctor-patient relationship, nor does it substitute for physical clinical evaluation. For life-threatening emergencies, accidental polytrauma, or acute injury, please report directly to our 24x7 Trauma Casualty at 1/1, High Court Road, Beoharbagh, Jabalpur or call our direct helpline 0761-2626123 / +91 76489-98668.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-black mb-2">4. No Guarantee of Clinical or Surgical Outcomes</h2>
            <p>
              Under National Medical Commission (NMC) regulations and established medicolegal principles, medical practice is inherently individualized. Clinical and surgical outcomes vary depending upon the patient's biological response, age, bone density, pre-existing co-morbidities (such as diabetes, hypertension, cardiac ailments), severity of injury, and post-operative physiotherapy compliance. MP Hospital &amp; Trauma Centre and its consulting doctors do not guarantee 100% cure, zero-risk, or uniform outcomes for any procedure.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-black mb-2">5. Mandatory Informed Consent Protocol</h2>
            <p>
              All surgical procedures, invasive interventions, blood transfusions, and regional/general anesthesia require formal written informed consent signed by the patient (if legally competent) or primary adult attendant/guardian in accordance with Supreme Court guidelines prior to surgery, detailing the diagnosis, procedural nature, potential risks, common complications, and alternative treatments.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-black mb-2">6. Insurance &amp; Cashless TPA Policy</h2>
            <p>
              Hospital admission, treatment estimates, and cashless mediclaim pre-authorizations are subject to individual insurer / TPA approval, policy exclusions, deductibles, and clinical documentation submitted during admission. Final financial liability for non-payable insurance items rests with the patient / primary attendant.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-black mb-2">7. Intellectual Property &amp; Patient Privacy</h2>
            <p>
              All clinical write-ups, photographs, logos, and digital assets published on mphospital.in are the intellectual property of MP Hospital &amp; Trauma Centre. In accordance with the Digital Personal Data Protection (DPDP) Act and medical ethics, all patient photography adheres strictly to informed consent and privacy protocols.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-black mb-2">8. Contact and Legal Correspondence</h2>
            <p>For questions or formal correspondence:</p>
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

