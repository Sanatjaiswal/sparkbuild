"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bone, HeartPulse, Building2 } from "lucide-react";
import { DirectorMedalIcon } from "@/components/ui/MedicalIcons";

export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Hospital Building Infrastructure Photo */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-neutral-100 border border-neutral-200 aspect-[16/9] w-full">
              <Image
                src="/images/about-hospital-building.jpg"
                alt="MP Hospital and Trauma Centre Building"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Clean Info Strip below image (no obstruction) */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 p-3.5 bg-neutral-50 rounded-xl border border-neutral-200 text-xs font-semibold text-neutral-800 shadow-xs">
              <span className="flex items-center gap-1.5 text-red-600 font-black">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                24x7 Emergency &amp; Trauma Centre
              </span>
              <span className="text-neutral-600 font-bold">
                Beoharbagh, Jabalpur (M.P.)
              </span>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-50 border border-sky-300 text-[#008ec7] text-xs font-black uppercase tracking-wider">
              <span>About MP Hospital</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black leading-tight tracking-tight">
              Premier Orthopedic, Trauma &amp; Surgical Centre in Jabalpur
            </h2>

            <p className="text-base text-gray-600 leading-relaxed font-normal">
              MP Hospital and Trauma Centre is dedicated to delivering clinical excellence in orthopedics, accidental trauma resuscitation, surgical, and sports medicine under the leadership of Dr. Abhishek Jain and our senior surgical team. With well-equipped laminar airflow operation theatres, a dedicated 24x7 Trauma ICU, and rapid rehabilitation protocols, we restore patient mobility and save lives every day.
            </p>

            {/* Clinical Leadership Card */}
            <div className="p-4 rounded-2xl bg-neutral-50/90 border border-neutral-200 flex items-center gap-4 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#008ec7] flex items-center justify-center shrink-0 border border-sky-200">
                <DirectorMedalIcon className="w-6 h-6" size={24} />
              </div>
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-sm font-bold text-neutral-900">Dr. Abhishek Jain</h4>
                  <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wide">
                    Director &amp; Senior Orthopedic Surgeon
                  </span>
                </div>
                <p className="text-xs text-neutral-600 font-medium">
                  MBBS, MS (Ortho), FIJR (Fellowship in Joint Replacement And Robotics) • Knee &amp; Hip Surgical, Arthroscopy &amp; Trauma Specialist
                </p>
              </div>
            </div>

            {/* Clinical Highlights with Crisp Medical Icons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-neutral-50/90 border border-neutral-200 text-center space-y-2 hover:border-sky-400 hover:shadow-md transition-all group">
                <div className="w-12 h-12 rounded-xl bg-sky-50 text-[#008ec7] flex items-center justify-center mx-auto border border-sky-200/80 shadow-xs group-hover:scale-110 transition-transform">
                  <Bone className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-black">Joint &amp; Orthopedics</h4>
                  <p className="text-xs font-medium text-gray-600">Precision Surgeries</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-50/90 border border-neutral-200 text-center space-y-2 hover:border-red-400 hover:shadow-md transition-all group">
                <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mx-auto border border-red-200/80 shadow-xs group-hover:scale-110 transition-transform">
                  <HeartPulse className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-black">24x7 Emergency</h4>
                  <p className="text-xs font-medium text-gray-600">Trauma ICU Life Support</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-50/90 border border-neutral-200 text-center space-y-2 hover:border-sky-400 hover:shadow-md transition-all group">
                <div className="w-12 h-12 rounded-xl bg-sky-50 text-[#008ec7] flex items-center justify-center mx-auto border border-sky-200/80 shadow-xs group-hover:scale-110 transition-transform">
                  <Building2 className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-black">Sterile Well-Equipped OT</h4>
                  <p className="text-xs font-medium text-gray-600">Ultra-Clean Environment</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-red-600 text-white hover:bg-red-700 font-bold text-sm uppercase tracking-wider transition-all duration-200 shadow-md shadow-red-600/20"
              >
                <span>Discover More</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full border border-neutral-300 hover:border-black font-semibold text-sm transition-all duration-200"
              >
                <span>Hospital Facilities</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
