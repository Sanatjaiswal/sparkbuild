"use client";

import React from "react";
import Link from "next/link";
import { Award, ArrowRight, Stethoscope } from "lucide-react";
import ResilientImage from "@/components/ui/ResilientImage";
import { useCMS } from "@/context/CMSContext";

export default function DoctorsCollageSection() {
  const { data } = useCMS();
  const teamMembers = data?.teamMembers || [];

  if (teamMembers.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 bg-neutral-50/90 border-t border-neutral-200/80 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-[#008EC7] text-xs font-black uppercase tracking-wider shadow-xs">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Our Medical Team</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-900 tracking-tight">
            Doctors, Degrees &amp; Specialists
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-normal">
            Experienced team of {teamMembers.length} orthopedic, neuro, general surgical, critical care ICU, radiology, RMO, and physiotherapy specialists at MP Hospital &amp; Trauma Centre.
          </p>
        </div>

        {/* Visual Doctors Collage Grid Frame */}
        <div className="bg-white rounded-3xl border border-neutral-200/90 shadow-md p-3 sm:p-5">
          <div className="flex flex-wrap justify-center gap-3 sm:gap-3.5">
            {teamMembers.map((member) => {
              const isDirector = member.id === "dr-abhishek-jain";
              const isRMO =
                member.id === "dr-mukesh-jain" ||
                (member.role || "").toLowerCase().includes("rmo");

              return (
                <div
                  key={member.id || member.name}
                  className={`flex flex-col rounded-2xl overflow-hidden border transition-all duration-300 group w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.6rem)] md:w-[calc(25%-0.7rem)] lg:w-[calc(20%-0.72rem)] ${
                    isDirector
                      ? "border-[#008EC7] ring-1 ring-sky-200 bg-sky-50/20 shadow-sm hover:shadow-lg"
                      : "border-neutral-200/90 bg-white hover:border-[#008EC7] hover:shadow-md"
                  }`}
                >
                  {/* Crisp Portrait Container (object-top preserves full face & head) */}
                  <div className="relative aspect-[4/5] w-full bg-white overflow-hidden border-b border-neutral-100">
                    <ResilientImage
                      src={member.image || "/images/dr-abhishek-jain.jpg"}
                      alt={`${member.name} - ${member.qualification || member.role}`}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Subtle Top-Left Specialty / Department Tag */}
                    <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-1 pointer-events-none">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider shadow-xs truncate max-w-full ${
                          isDirector
                            ? "bg-red-600 text-white"
                            : isRMO
                              ? "bg-emerald-600 text-white"
                              : "bg-[#008EC7]/95 text-white"
                        }`}
                      >
                        {isDirector
                          ? "Director • Ortho"
                          : isRMO
                            ? "RMO"
                            : member.department || "Specialist"}
                      </span>
                    </div>
                  </div>

                  {/* Doctor Name, Specialist Title & Degree */}
                  <div className="p-2.5 sm:p-3 flex-1 flex flex-col justify-between gap-1.5">
                    <div className="space-y-0.5">
                      <h3 className="text-xs sm:text-sm font-black text-neutral-900 leading-tight group-hover:text-[#008EC7] transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-[10.5px] sm:text-[11px] font-bold text-[#008EC7] leading-snug">
                        {member.role}
                      </p>
                    </div>

                    {member.qualification && (
                      <div className="inline-flex items-start gap-1 px-2 py-1 rounded-lg bg-neutral-50 border border-neutral-200/80 text-[10px] font-bold text-neutral-800 leading-tight mt-auto">
                        <Award className="w-3 h-3 text-red-600 shrink-0 mt-0.5" />
                        <span>{member.qualification}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Link to Full Team Page */}
        <div className="text-center mt-10">
          <Link
            href="/our-team"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#008EC7] hover:bg-[#00709e] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-md shadow-[#008EC7]/20 transition-all active:scale-95"
          >
            <span>Explore Full Doctor Profiles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
