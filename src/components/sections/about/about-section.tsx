"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface CardItem {
  title: string;
  description: string;
  imageSrc: string;
}

const cardsData: CardItem[] = [
  {
    title: "Kebutuhan Teknologi",
    description:
      "Mengintegrasikan teknologi modern untuk meningkatkan efisiensi, mempercepat alur kerja, dan mendorong inovasi berkelanjutan.",
    imageSrc: "/images/teknologi-card.webp",
  },
  {
    title: "Tata Kelola Operasional",
    description:
      "Membangun standar prosedur dan pengawasan sistematis guna memastikan seluruh aktivitas operasional berjalan secara tertib, efisien, dan transparan.",
    imageSrc: "/images/oprasional-card.webp",
  },
  {
    title: "Strategi Pemasaran",
    description:
      "Merancang pendekatan pemasaran berbasis data untuk menjangkau target pasar secara tepat, memperkuat identitas brand, dan mendorong pertumbuhan bisnis.",
    imageSrc: "/images/pemasaran-card.webp",
  },
];

export default function AboutSection() {
  return (
    <section id="about-us" className="w-full bg-white text-neutral-900 py-20 px-6 sm:px-12 md:px-16 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        
        {/* "About Us" */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-6 py-2 rounded-full bg-[#2D6A4F] text-white text-sm font-semibold tracking-wide shadow-sm cursor-pointer">
            About Us
          </span>
        </motion.div>

        {/* Headings & Deskripsi */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-snug tracking-tight text-neutral-900 max-w-5xl"
        >
          By Digitalisasi adalah mitra terintegrasi{" "}
          <span className="text-[#2D6A4F]">(all-in-one partner)</span> yang
          hadir untuk mendampingi{" "}
          <span className="text-amber-500">UMKM dan perusahaan rintisan</span>{" "}
          (startup) bertransformasi ke era digital secara mulus, tanpa{" "}
          <span className="text-[#7E7047]">terkendala biaya tinggi</span>.
        </motion.h2>

        {/* Container Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {cardsData.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              whileHover={{ 
                y: -6,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="group relative flex flex-col justify-between rounded-3xl bg-gradient-to-b from-[#1F4A37] via-[#23533E] to-[#2D6A4F] text-white p-7 overflow-hidden h-[460px] shadow-xl border border-emerald-800/40 cursor-pointer"
            >
              {/* Efek Shadow */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-transparent opacity-0 -translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-in-out pointer-events-none z-0" />

              {/* Teks Card */}
              <div className="relative z-10 flex flex-col gap-3">
                <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-amber-300 transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-normal">
                  {card.description}
                </p>
              </div>

              {/* Gambar Card */}
              <div className="absolute bottom-0 left-0 w-full h-[210px] pointer-events-none z-10 flex items-end justify-start">
                <div className="relative w-full h-full">
                  <Image
                    src={card.imageSrc}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain object-bottom-left"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}