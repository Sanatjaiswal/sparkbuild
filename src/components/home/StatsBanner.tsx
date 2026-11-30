"use client";

import React from "react";
import { HeartPulse, Award, Building2 } from "lucide-react";
import { useCMS } from "@/context/CMSContext";

const ICON_MAP: Record<string, any> = {
  HeartPulse,
  Award,
  Building2,
};

export default function StatsBanner() {
  const { data } = useCMS();
  const rawItems = data?.siteConfig?.statsBanner && data.siteConfig.statsBanner.length > 0
    ? data.siteConfig.statsBanner
    : [
        {
          iconName: "HeartPulse",
          iconColor: "text-red-600",
          title: "24x7 Trauma & Emergency",
          desc: "Immediate casualty triage, dedicated trauma ICU, and round-the-clock ALS ambulance availability in Jabalpur.",
        },
        {
          iconName: "Award",
          iconColor: "text-sky-600",
          title: "Direct Senior Doctor Care",
          desc: "Personalized treatment and surgeries led directly by Dr. Abhishek Jain with transparent guidance and senior consultant access.",
        },
        {
          iconName: "Building2",
          iconColor: "text-red-600",
          title: "Two Modular OTs & ICU",
          desc: "Cleanroom sterile operation theatres (OT 1 & OT 2) with C-arm fluoroscopy and dedicated critical care trauma ICU.",
        },
      ];

  const bannerItems = rawItems;

  return (
    <section className="bg-white text-neutral-900 py-10 border-y border-neutral-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-neutral-200">
          {bannerItems.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] || HeartPulse;
            return (
              <div
                key={idx}
                className={`flex items-start gap-4 group ${idx > 0 ? "pt-6 md:pt-0 md:pl-8" : ""}`}
              >
                <Icon className={`w-8 h-8 ${item.iconColor || "text-red-600"} stroke-[2.2] shrink-0 mt-0.5 group-hover:scale-110 transition-transform`} />
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-neutral-900 tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

