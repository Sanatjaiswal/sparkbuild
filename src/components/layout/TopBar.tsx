"use client";

import React from "react";
import { Phone, Mail } from "lucide-react";
import { FacebookIcon, InstagramIcon, WhatsappIcon } from "@/components/ui/SocialIcons";
import { useCMS } from "@/context/CMSContext";

export default function TopBar() {
  const { data } = useCMS();
  const siteConfig = data.siteConfig;

  return (
    <div className="bg-[#008EC7] text-white text-xs font-bold h-10 px-3 sm:px-6 lg:px-8 border-none shadow-xs select-none relative z-40 flex items-center">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-2 overflow-hidden">
        {/* Left Side: Contact Phone & Email */}
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          {/* Main Hospital Number Highlighted */}
          <a
            href="tel:+917648998668"
            className="flex items-center gap-1.5 bg-emerald-500/90 hover:bg-emerald-600 text-white px-2.5 sm:px-3 py-1 rounded-full text-xs font-black shadow-xs border border-emerald-300/40 transition-all active:scale-95 whitespace-nowrap"
            title="Main Hospital Line: +91 76489-98668"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-200 animate-pulse" />
            <span className="text-[10px] uppercase tracking-wider bg-white/20 px-1.5 py-0.5 rounded font-black text-white">Main</span>
            <Phone className="w-3 h-3 fill-white text-white shrink-0" />
            <span>+91 76489-98668</span>
          </a>

          <a
            href={`tel:${siteConfig.phone1Raw || siteConfig.phone1}`}
            className="hidden sm:flex items-center gap-1.5 text-white hover:text-sky-100 font-extrabold transition-colors text-xs whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 fill-white text-white shrink-0" />
            <span>{siteConfig.phone1}</span>
          </a>

          <a
            href="tel:+917614037843"
            className="hidden md:flex items-center gap-1.5 text-white hover:text-sky-100 font-extrabold transition-colors text-xs whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 fill-white text-white shrink-0" />
            <span>+91 7614037843</span>
          </a>

          <a
            href={`mailto:${siteConfig.email}`}
            className="hidden xl:flex items-center gap-1.5 text-white hover:text-sky-100 font-extrabold transition-colors text-xs whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5 text-white stroke-[2.2] shrink-0" />
            <span>{siteConfig.email}</span>
          </a>
        </div>

        {/* Right Side: Follow Us + Social Icons (WhatsApp, Facebook & Instagram) */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <span className="text-white font-extrabold text-xs hidden sm:inline">Follow Us:</span>

          {/* WhatsApp */}
          <a
            href="https://wa.me/917648998668"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="w-5 h-5 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-xs"
            title="WhatsApp: +91 76489-98668"
          >
            <WhatsappIcon className="w-3 h-3 fill-white text-white" />
          </a>

          {/* Facebook */}
          <a
            href={siteConfig.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="w-5 h-5 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-xs"
          >
            <FacebookIcon className="w-3 h-3 fill-white text-white" />
          </a>

          {/* Instagram */}
          <a
            href={siteConfig.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-xs"
          >
            <InstagramIcon className="w-3 h-3 fill-white text-white" />
          </a>
        </div>
      </div>
    </div>
  );
}
