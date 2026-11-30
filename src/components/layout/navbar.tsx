"use client";

import React, { useState, useEffect } from "react";
import { motion, animate } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about-us" },
  { name: "Our Vision", href: "#our-vision" },
  { name: "Core Service", href: "#core-service" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fungsi smooth scroll menggunakan Framer Motion animate
  const handleScrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setActiveTab(href); // Pindahkan indikator aktif dengan mulus

    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);

    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const targetPosition = elementPosition + window.scrollY - navHeight;

      // Animasi scroll dengan kurva cubic-bezier yang sangat halus
      animate(window.scrollY, targetPosition, {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1], // Custom ease-out quint
        onUpdate: (latest) => window.scrollTo(0, latest),
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center items-center pt-4 px-4 transition-all duration-300 pointer-events-none">
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        layout
        className={`pointer-events-auto flex items-center justify-between transition-all duration-300 ease-in-out border border-white/10 backdrop-blur-md ${
          isScrolled
            ? "w-full max-w-7xl rounded-full bg-gray-200/50 px-6 py-2.5 shadow-2xl shadow-black/50"
            : "w-full max-w-full rounded-none bg-transparent px-8 py-4 border-none"
        }`}
      >
        {/* Brand / Logo & Name */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => {
            setActiveTab("#home");
            animate(window.scrollY, 0, {
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
              onUpdate: (latest) => window.scrollTo(0, latest),
            });
          }}
        >
          <div className="relative flex items-center justify-center">
            <Image 
                          src="/images/logo-full-digitalisasi.png"
                          alt="HRIS By Digitalisasi Logo" 
                          width={219.98} 
                          height={49} 
                          className="w-full h-auto object-contain rounded-3xl"
                          priority
                        />
          </div>
        </motion.div>

        {/* Navigation Links dengan Animasi Sliding Pill */}
        <ul className="hidden md:flex items-center gap-2 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = activeTab === link.href;
            return (
              <li key={link.name} className="relative">
                <Link
                  href={link.href}
                  onClick={(e) => handleScrollToSection(e, link.href)}
                  className="relative block px-4 py-2 cursor-pointer"
                >
                  {/* Kapsul latar belakang yang berpindah mulus saat diklik */}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-[#355552]/15 -z-10"
                    />
                  )}

                  {/* Efek teks membal saat diklik */}
                  <motion.span
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.94 }}
                    className={`inline-block font-bold transition-colors duration-200 ${
                      isActive
                        ? "text-[#355552]"
                        : "text-[#355552]/75 hover:text-[#355552]"
                    }`}
                  >
                    {link.name}
                  </motion.span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Action Buttons */}
        <div className="text-center">
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            href="https://wa.me/6281317332868"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-white bg-[#355552] hover:bg-[#263f3d] rounded-full transition-colors duration-200 shadow-md"
          >
            Contact Us
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.a>
        </div>
      </motion.nav>
    </header>
  );
}