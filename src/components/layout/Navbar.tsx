"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Menu, X, Calendar, Phone, Ambulance, ShieldCheck } from "lucide-react";
import { navItems, siteConfig } from "@/data/siteData";

const AmbulanceModal = dynamic(() => import("@/components/ui/AmbulanceModal"), {
  ssr: false,
});

interface NavbarProps {
  onOpenConsultation?: () => void;
}

export default function Navbar({ onOpenConsultation }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAmbulanceOpen, setIsAmbulanceOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleAppointmentClick = () => {
    setMobileMenuOpen(false);
    if (onOpenConsultation) {
      onOpenConsultation();
    } else {
      router.push("/appointment-letter");
    }
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <nav
      className={`sticky top-0 z-50 w-full bg-white/98 backdrop-blur-md text-neutral-900 border-b border-neutral-200/90 transition-shadow duration-200 py-2.5 sm:py-3 ${
        isScrolled ? "shadow-md" : "shadow-xs"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 xl:gap-4">
          {/* Official Registered Stacked Logo on the left */}
          <Link href="/" className="flex items-center gap-2 group shrink-0 py-0.5" aria-label="MP Hospital & Trauma Centre Jabalpur Home">
            <Image
              src="/images/mp-hospital-registered-logo.png"
              alt="MP Hospital & Trauma Centre"
              width={180}
              height={157}
              className="h-16 sm:h-18 md:h-20 w-auto object-contain transition-transform duration-200 group-hover:scale-102"
              priority
              unoptimized
            />
          </Link>

          {/* Desktop Navigation Links: Clean High-Contrast Dark Text */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6 shrink-0">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs lg:text-[13px] xl:text-[14px] 2xl:text-[15px] font-bold transition-colors duration-150 whitespace-nowrap ${
                    isActive
                      ? "text-red-600 font-extrabold"
                      : "text-neutral-800 hover:text-red-600"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </div>

          {/* Right Side in Navbar: Action Buttons + QCI & NABH Accreditations + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden sm:flex flex-col items-center justify-center gap-1.5 shrink-0">
              <div className="flex items-center gap-2">
                {/* 24x7 Ambulance Button */}
                <button
                  onClick={() => setIsAmbulanceOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 h-9 lg:h-10 px-3 xl:px-4 rounded-md bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs xl:text-sm tracking-wider uppercase transition-all duration-200 active:scale-95 shadow-md shadow-red-900/20 whitespace-nowrap cursor-pointer group"
                  title="24x7 Emergency Ambulance Service"
                >
                  <Ambulance className="w-4 h-4 shrink-0 group-hover:scale-110 transition-transform" />
                  <span>Ambulance</span>
                </button>

                {/* Book Appointment Button */}
                <button
                  onClick={handleAppointmentClick}
                  className="inline-flex items-center justify-center h-9 lg:h-10 px-3.5 xl:px-5 rounded-md bg-[#008EC7] hover:bg-[#0077a8] text-white font-extrabold text-xs xl:text-sm tracking-wider uppercase transition-all duration-200 active:scale-95 shadow-md shadow-sky-600/20 whitespace-nowrap cursor-pointer"
                >
                  <span>Book Appointment</span>
                </button>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-50 border border-sky-200/90 text-[9px] xl:text-[10px] font-black tracking-wider uppercase text-[#008EC7] whitespace-nowrap">
                <ShieldCheck className="w-3 h-3 text-[#008EC7] shrink-0" />
                <span>NABH AND QCI ACCREDITED HOSPITAL</span>
              </span>
            </div>

            {/* Official Accreditation Logos (QCI & NABH) on Top Right */}
            <div
              className="flex items-center gap-1.5 sm:gap-2 sm:pl-2.5 sm:border-l sm:border-neutral-200 shrink-0"
              aria-label="QCI and NABH Accredited – Patient Safety & Quality of Care"
            >
              <Image
                src="/images/qci-logo.png"
                alt="Quality Council of India (QCI)"
                width={385}
                height={475}
                className="h-10 sm:h-12 lg:h-14 xl:h-16 w-auto object-contain"
                priority
                unoptimized
              />
              <Image
                src="/images/nabh-logo.png"
                alt="NABH Accredited – Patient Safety & Quality of Care"
                width={773}
                height={773}
                className="h-10 sm:h-12 lg:h-14 xl:h-16 w-auto object-contain"
                priority
                unoptimized
              />
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-neutral-800 hover:bg-neutral-100 focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6 text-black" /> : <Menu className="w-6 h-6 text-black" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Mobile Drawer Menu using React Portal directly on document.body */}
      {mounted &&
        mobileMenuOpen &&
        createPortal(
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: "100vw",
              height: "100vh",
              maxHeight: "100vh",
              zIndex: 999999,
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#111111",
              color: "#ffffff",
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
          >
            {/* Mobile Menu Header */}
            <div
              style={{ flexShrink: 0 }}
              className="flex items-center justify-between px-5 py-4 border-b border-neutral-800 bg-neutral-900/95"
            >
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="inline-flex items-center p-2 bg-white rounded-xl shadow-xs">
                <Image
                  src="/images/mp-hospital-registered-logo.png"
                  alt="MP Hospital & Trauma Centre"
                  width={140}
                  height={122}
                  className="h-14 w-auto object-contain"
                  unoptimized
                />
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-10 h-10 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white flex items-center justify-center transition-all cursor-pointer active:scale-95 border border-neutral-700"
                aria-label="Close menu"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Scrollable Content Body with Explicit Flex Bounds */}
            <div
              style={{
                flex: "1 1 0%",
                minHeight: 0,
                overflowY: "auto",
                WebkitOverflowScrolling: "touch",
              }}
              className="px-5 py-6 space-y-6 text-white"
            >
              {/* Navigation Links */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-neutral-400 px-3 pb-1">
                  Menu
                </p>
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between py-3.5 px-4 text-base font-bold rounded-xl transition-all ${
                        isActive
                          ? "bg-red-600 text-white shadow-md shadow-red-900/30"
                          : "text-neutral-200 hover:bg-neutral-800/80 hover:text-white"
                      }`}
                    >
                      <span>{item.title}</span>
                      <span className="text-xs opacity-60">→</span>
                    </Link>
                  );
                })}
              </div>

              {/* Quick Action Buttons: Ambulance & Book Appointment */}
              <div className="pt-2 space-y-2.5">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-neutral-400 px-3 pb-1">
                  Emergency &amp; Booking
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsAmbulanceOpen(true);
                    }}
                    className="flex items-center justify-center gap-2 py-3.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-red-900/30 active:scale-95 transition-all cursor-pointer"
                  >
                    <Ambulance className="w-4 h-4" />
                    <span>Ambulance</span>
                  </button>

                  <button
                    onClick={handleAppointmentClick}
                    className="flex items-center justify-center gap-2 py-3.5 px-3 rounded-xl bg-[#008EC7] hover:bg-[#0077a8] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-sky-600/30 active:scale-95 transition-all cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book OPD</span>
                  </button>
                </div>
              </div>

              {/* Doctor Leadership Info */}
              <div className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-xs">
                <p className="text-[10px] text-neutral-400 font-semibold uppercase tracking-wider">Medical Director</p>
                <p className="text-neutral-200 font-bold text-sm mt-0.5">Dr. Abhishek Jain</p>
                <p className="text-[11px] text-neutral-400">MBBS, MS (Ortho), FIJR (Fellowship in Joint Replacement And Robotics) • Joint &amp; Trauma Specialist</p>
              </div>

              {/* Direct 24x7 Helpline */}
              <div className="space-y-2 pb-6">
                <a
                  href="tel:+917648998668"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 border border-emerald-400 text-white font-extrabold text-sm shadow-md"
                >
                  <Phone className="w-4 h-4 text-white" />
                  <span>Main Line: +91 76489-98668</span>
                </a>
                <a
                  href={`tel:${siteConfig.phone1Raw || siteConfig.phone1}`}
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-neutral-900 border border-neutral-700 text-neutral-200 font-bold text-xs hover:border-red-500 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-red-500" />
                  <span>Landline: {siteConfig.phone1}</span>
                </a>
                <a
                  href="tel:+917614037843"
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-neutral-900 border border-neutral-700 text-neutral-200 font-bold text-xs hover:border-red-500 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-red-500" />
                  <span>Alternate: +91 7614037843</span>
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Ambulance Emergency Hotline Modal */}
      <AmbulanceModal isOpen={isAmbulanceOpen} onClose={() => setIsAmbulanceOpen(false)} />
    </nav>
  );
}
