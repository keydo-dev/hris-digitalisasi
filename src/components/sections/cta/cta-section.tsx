"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { MessageCircle, Mail } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="relative w-full bg-[#FFD43B] text-[#1E3A2B] py-20 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        
        {/* Judul Utama / Header Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center justify-center font-extrabold text-3xl sm:text-5xl md:text-6xl tracking-tight leading-tight mb-4"
        >
          <span>Siap Bertransformasi</span>
          
          <div className="flex items-center justify-center gap-3 my-2 flex-wrap">
            <span>ke</span>
            
            {/* Badge "Era Digital" dengan Animasi Goyang (Wiggle & Float) */}
            <motion.span
              animate={{ 
                rotate: [-2, 3, -3, 2, -2],
                y: [0, -6, 0]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 3, 
                ease: "easeInOut" 
              }}
              whileHover={{ scale: 1.08, rotate: 0 }}
              className="bg-[#1B3B2B] text-white px-5 py-2 rounded-2xl shadow-xl inline-block cursor-pointer select-none"
            >
              Era Digital
            </motion.span>
          </div>

          <span>bersama kami?</span>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="text-lg sm:text-xl font-medium text-[#2C4D3B] mb-8"
        >
          Konsultasikan kebutuhan bisnis anda ke kami!
        </motion.p>

        {/* Tombol Aksi (WhatsApp & Email) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-14"
        >
          {/* WhatsApp Button */}
          <motion.a
            href="https://wa.me/6281317332868" // Ganti dengan nomor WhatsApp milikmu
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-[#2D6A4F] hover:bg-[#23533E] text-white font-semibold px-6 py-3.5 rounded-full shadow-lg transition-colors text-sm sm:text-base"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>Chat via WhatsApp</span>
          </motion.a>

          {/* Email Button */}
          <motion.a
            href="mailto:hrisbydigitalisasi@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-[#1B3B2B] hover:bg-[#12271C] text-white font-semibold px-6 py-3.5 rounded-full shadow-lg transition-colors text-sm sm:text-base"
          >
            <Mail className="w-5 h-5" />
            <span>Kirimkan ke Email</span>
          </motion.a>
        </motion.div>

        {/* Banner Gambar Tablet dengan Animasi Zoom/Pop-up */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="w-full max-w-7xl rounded-3xl overflow-hidden shadow-2xl border-4 border-black/10 relative h-[250px] sm:h-[380px] md:h-[450px]"
        >
          {/* Gambar Tablet / Mockup */}
          <Image
            src="/images/oprasional-card.webp" 
            alt="Transformasi Digital UMKM"
            fill
            className="object-cover object-center"
            priority
          />
        </motion.div>

      </div>
    </section>
  );
}