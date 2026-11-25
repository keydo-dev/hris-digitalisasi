"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-6 md:px-12 overflow-hidden bg-white">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* KOLOM KIRI: Teks & CTA */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start justify-center"
        >
          {/* Judul Utama */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6">
            <span className="text-[#37763F]">STOP</span>{" "}
            <span className="text-[#F3B000]">Pakai Excel!</span> <br />
            <span className="text-[#F3B000]">Saatnya UMKM Go Digital</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl font-semibold text-[#2D5A4C] mb-8">
            HRIS For UMKM
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <motion.a
              href="#demo"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3.5 rounded-full font-semibold text-neutral-900 bg-[#FCD34D] hover:bg-amber-300 transition-colors shadow-md"
            >
              Demo Project
            </motion.a>

            <motion.a
              href="#vision"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3.5 rounded-full font-semibold text-white bg-[#37763F] hover:bg-emerald-700 transition-colors shadow-md"
            >
              Our Vision
            </motion.a>
          </div>
        </motion.div>

        {/* KOLOM KANAN: 1 Gambar Mockup Utuh */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-5 relative flex justify-center items-center"
        >
          {/* Container Mockup */}
          <motion.div 
            animate={{ y: [-6, 6, -6] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="relative w-full max-w-[700px] h-auto drop-shadow-2xl"
          >
            {/* Image Mockup*/}
            <Image 
              src="/images/iphone-mockup.webp"
              alt="HRIS By Digitalisasi Mobile App" 
              width={700} 
              height={700} 
              className="w-full h-auto object-contain rounded-3xl"
              priority
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}