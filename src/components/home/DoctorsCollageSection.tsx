"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Award,
  ArrowRight,
  Stethoscope,
  X,
  Phone,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import ResilientImage from "@/components/ui/ResilientImage";
import { useCMS } from "@/context/CMSContext";
import { TeamMember } from "@/data/siteData";

export default function DoctorsCollageSection() {
  const { data } = useCMS();
  const teamMembers = data?.teamMembers || [];
  const [selectedDoctor, setSelectedDoctor] = useState<TeamMember | null>(null);

  useEffect(() => {
    if (!selectedDoctor) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDoctor(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedDoctor]);

  if (teamMembers.length === 0) return null;

  const getBadgeLabel = (member: TeamMember) => {
    if (member.id === "dr-abhishek-jain") return "Director";
    if (
      member.id === "dr-mukesh-jain" ||
      (member.role || "").toLowerCase().includes("rmo")
    ) {
      return "RMO";
    }
    return "Specialist";
  };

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
            Our Doctors &amp; Specialists
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-normal">
            Click on any doctor card below to view their complete specialization and clinical profile.
          </p>
        </div>

        {/* Clean Doctors Collage Grid (Photo + Name + Degree only) */}
        <div className="bg-white rounded-3xl border border-neutral-200/90 shadow-md p-3 sm:p-5">
          <div className="flex flex-wrap justify-center gap-3 sm:gap-3.5">
            {teamMembers.map((member) => {
              const isDirector = member.id === "dr-abhishek-jain";

              return (
                <button
                  key={member.id || member.name}
                  type="button"
                  onClick={() => setSelectedDoctor(member)}
                  aria-label={`View full details for ${member.name}`}
                  className={`text-left flex flex-col rounded-2xl overflow-hidden border transition-all duration-300 group cursor-pointer w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.6rem)] md:w-[calc(25%-0.7rem)] lg:w-[calc(20%-0.72rem)] focus:outline-none focus:ring-2 focus:ring-[#008EC7] ${
                    isDirector
                      ? "border-[#008EC7] ring-1 ring-sky-200 bg-sky-50/15 shadow-sm hover:shadow-lg"
                      : "border-neutral-200/90 bg-white hover:border-[#008EC7] hover:shadow-md"
                  }`}
                >
                  {/* Unobstructed Portrait Photo */}
                  <div className="relative aspect-[4/5] w-full bg-white overflow-hidden border-b border-neutral-100">
                    <ResilientImage
                      src={member.image || "/images/dr-abhishek-jain.jpg"}
                      alt={`${member.name} - ${member.qualification || ""}`}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Clean Name & Degree Only */}
                  <div className="p-2.5 sm:p-3 flex-1 flex flex-col items-center text-center justify-center gap-1">
                    <h3 className="text-xs sm:text-sm font-black text-neutral-900 leading-tight group-hover:text-[#008EC7] transition-colors">
                      {member.name}
                    </h3>
                    {member.qualification && (
                      <p className="text-[10.5px] sm:text-[11px] font-bold text-[#008EC7] leading-snug line-clamp-2">
                        {member.qualification}
                      </p>
                    )}
                    <span className="text-[10px] font-bold text-neutral-400 group-hover:text-neutral-700 transition-colors pt-0.5">
                      View Details →
                    </span>
                  </div>
                </button>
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
            <span>View All {teamMembers.length} Specialists</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Doctor Full Information Modal */}
      {selectedDoctor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
          onClick={() => setSelectedDoctor(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedDoctor.name} Full Profile`}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden max-h-[90vh] flex flex-col sm:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedDoctor(null)}
              aria-label="Close doctor profile"
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Portrait Column */}
            <div className="relative w-full sm:w-56 md:w-64 aspect-[4/3] sm:aspect-auto sm:min-h-[340px] bg-white border-b sm:border-b-0 sm:border-r border-neutral-200 shrink-0">
              <ResilientImage
                src={selectedDoctor.image || "/images/dr-abhishek-jain.jpg"}
                alt={selectedDoctor.name}
                fill
                loading="eager"
                sizes="(max-width: 640px) 100vw, 256px"
                className="object-cover object-top"
              />
            </div>

            {/* Full Doctor Information Column */}
            <div className="p-5 sm:p-6 overflow-y-auto flex-1 flex flex-col justify-between gap-4 select-text">
              <div className="space-y-3 pr-6 sm:pr-8">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-black uppercase tracking-wider">
                    {getBadgeLabel(selectedDoctor)}
                  </span>
                  {selectedDoctor.department && (
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-[#008EC7] text-[10px] font-extrabold uppercase tracking-wider">
                      {selectedDoctor.department}
                    </span>
                  )}
                </div>

                {/* Name & Specialty Role */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-neutral-900 leading-tight">
                    {selectedDoctor.name}
                  </h3>
                  <p className="text-sm font-extrabold text-[#008EC7] mt-0.5">
                    {selectedDoctor.role}
                  </p>
                </div>

                {/* Full Degree / Qualification */}
                {selectedDoctor.qualification && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm font-bold text-neutral-800 leading-snug">
                    <Award className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{selectedDoctor.qualification}</span>
                  </div>
                )}

                {/* Full Bio / Clinical Experience */}
                {selectedDoctor.bio && (
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {selectedDoctor.bio}
                  </p>
                )}

                <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>MP Hospital &amp; Trauma Centre, Beoharbagh, Jabalpur</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-neutral-100">
                <Link
                  href="/appointment-letter"
                  onClick={() => setSelectedDoctor(null)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#008EC7] hover:bg-[#00709e] text-white text-xs font-extrabold uppercase tracking-wider transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book OPD Visit</span>
                </Link>
                <a
                  href="tel:+917648998668"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold uppercase tracking-wider transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Hospital</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
