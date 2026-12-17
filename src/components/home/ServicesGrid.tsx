"use client";

import React from "react";
import ResilientImage from "@/components/ui/ResilientImage";
import { Scissors, Sparkles, HeartPulse, ShieldCheck, Stethoscope, Brain, Bone, Scan } from "lucide-react";

// Departments matching MP Hospital Specialties
const hospitalCards = [
  {
    id: "general-surgery",
    title: "General Surgery",
    image: "/images/general-surgery.jpg",
    icon: Scissors,
    iconColor: "text-red-600",
    items: [
      "Laparoscopic Gallbladder & Appendix Surgery",
      "Advanced Laser Treatment for Piles & Fistula",
      "Minimally Invasive Hernia Repair",
      "Abdominal & Gastrointestinal Care",
      "Emergency Wound Care & Minor Surgeries",
    ],
  },
  {
    id: "plastic-surgery",
    title: "Plastic Surgery",
    image: "/images/plastic-surgery.jpg",
    icon: Sparkles,
    iconColor: "text-[#008EC7]",
    items: [
      "Reconstructive & Microvascular Surgery",
      "Specialized Burn Care & Scar Revision",
      "Facial Trauma & Aesthetic Repair",
      "Cosmetic & Soft Tissue Restoration",
      "Hand Surgery & Tissue Reconstruction",
    ],
  },
  {
    id: "gynecology-surgery",
    title: "Gynecology Surgery",
    image: "/images/gynecology-surgery.jpg",
    icon: HeartPulse,
    iconColor: "text-rose-600",
    items: [
      "Uterus Removal (Hysterectomy)",
      "Ovarian Cyst & Uterine Fibroid Surgery",
      "Comprehensive Women's Healthcare",
      "Infertility Assessment & Care",
      "Pelvic Pain & Menstrual Disorder Care",
    ],
  },
  {
    id: "dental-department",
    title: "Dental Department",
    image: "/images/dental-department.jpg",
    icon: ShieldCheck,
    iconColor: "text-blue-600",
    items: [
      "Single-Sitting Root Canal Treatment (RCT)",
      "Painless Tooth Extraction & Wisdom Surgery",
      "Advanced Dental Implants & Crowns",
      "Maxillofacial Jaw Trauma & Fracture Care",
      "Aesthetic Smile Makeover & Cleaning",
    ],
  },
  {
    id: "medical-medicine-management",
    title: "Medical Medicine Management",
    image: "/images/medicine-management.jpg",
    icon: Stethoscope,
    iconColor: "text-indigo-600",
    items: [
      "Diabetes, Blood Pressure & Thyroid Care",
      "Chest Infections, Asthma & Lung Care",
      "Viral Fevers, Dengue & Infectious Diseases",
      "24x7 Multi-Organ Inpatient Intensive Care",
      "Senior Citizen Preventive Health Checks",
    ],
  },
  {
    id: "spine-neurology",
    title: "Spine & Neurology",
    image: "/images/spine-neurology.jpg",
    icon: Brain,
    iconColor: "text-purple-600",
    items: [
      "Slip Disc & Lumbar Spine Decompression",
      "Emergency Brain Trauma & Head Injury Care",
      "Acute Stroke & Paralysis Rehabilitation",
      "Minimally Invasive Spinal Surgery",
      "Chronic Migraine & Nerve Disorder Care",
    ],
  },
  {
    id: "orthopedic-trauma",
    title: "Orthopedic & Trauma Surgery",
    image: "/images/orthopedic-trauma.jpg",
    icon: Bone,
    iconColor: "text-[#008EC7]",
    items: [
      "Total Knee & Hip Surgical Procedures",
      "24x7 Polytrauma & Complex Fracture Care",
      "Keyhole Knee & Shoulder Arthroscopy",
      "Sports Ligament & Cartilage Repair",
      "Rapid Recovery Post-Op Mobilization",
    ],
  },
  {
    id: "radiology-department",
    title: "Radiology Department",
    image: "/images/radiology-department.jpg",
    icon: Scan,
    iconColor: "text-cyan-600",
    items: [
      "X-Ray 300 mA Fixed Unit (High Frequency)",
      "Konica Minolta CR System",
      "100 mA Mobile Unit",
      "Allengers C-Arm High Frequency Latest Machine",
      "All Types of Sonography",
      "2D Echo",
      "ECG",
    ],
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-white via-neutral-50 to-white relative overflow-hidden select-none">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - Only Specialities & Services without bg or border line */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black tracking-tight">
            Specialities &amp; Services
          </h2>
        </div>

        {/* 8 Department Cards (Centered Flex Wrap: 4 on row 1, 4 on row 2) */}
        <div className="flex flex-wrap justify-center gap-6 lg:gap-7">
          {hospitalCards.map((card) => {
            const IconComp = card.icon;
            return (
              <div
                key={card.id}
                className="flex flex-col relative group w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.3125rem)]"
              >
                {/* 1. Top Image peeking out with rounded top corners */}
                <div className="relative h-44 sm:h-48 w-full rounded-t-[28px] overflow-hidden shadow-sm bg-neutral-900 border-x border-t border-neutral-300">
                  <ResilientImage
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>

                {/* 2. Overlapping White Card with Black 2px Border and Rounded Corners */}
                <div className="-mt-12 sm:-mt-14 relative z-10 mx-1 sm:mx-1.5 bg-white rounded-[26px] border-[2px] border-black p-4 sm:p-5 shadow-lg group-hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center flex-1 justify-between min-h-[370px]">
                  {/* Bare Icon without box or background */}
                  <div className="w-12 h-12 mb-2 flex items-center justify-center">
                    <IconComp className={`w-10 h-10 ${card.iconColor} stroke-[2.2] group-hover:scale-110 transition-transform`} />
                  </div>

                  {/* Centered Bold Title */}
                  <h3 className="text-base font-black text-black leading-snug mb-3 text-center min-h-[44px] flex items-center justify-center">
                    {card.title}
                  </h3>

                  {/* Bullet list with crisp checkmark ✔ */}
                  <ul className="space-y-2 w-full text-left flex-1 mb-2">
                    {card.items.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs font-semibold text-neutral-800 leading-snug"
                      >
                        <span className="text-[#008EC7] font-black text-xs shrink-0 mt-0.5 leading-none">
                          ✔
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
