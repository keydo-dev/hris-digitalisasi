"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface ValueItem {
  id: number;
  title: string;
  description: string;
  bgActive: string;
  bgInactive: string;
  textColor: string;
}

const valueItems: ValueItem[] = [
  {
    id: 1,
    title: "All-in-One Solution",
    description:
      "Solusi lintas divisi (HR, Marketing, & Pajak) yang terintegrasi penuh tanpa perlu mengelola banyak vendor berbeda.",
    bgActive: "bg-[#1E3A2B]", // Hijau gelap pekat
    bgInactive: "bg-[#D4AF37]", // Kuning/Aksen
    textColor: "text-white",
  },
  {
    id: 2,
    title: "Transparan & Terjangkau",
    description:
      "Memberikan kejelasan struktur biaya tanpa ada biaya tersembunyi, dirancang ramah untuk anggaran bisnis skala kecil hingga menengah.",
    bgActive: "bg-[#1E3A2B]",
    bgInactive: "bg-[#94A3B8]", // Abu-abu kebiruan / sage
    textColor: "text-white",
  },
  {
    id: 3,
    title: "Bahasa Praktis & Solutif",
    description:
      "Penyampaian informasi dan fitur sistem menggunakan bahasa yang mudah dipahami sehari-hari tanpa istilah teknis yang rumit.",
    bgActive: "bg-[#1E3A2B]",
    bgInactive: "bg-[#64748B]",
    textColor: "text-white",
  },
  {
    id: 4,
    title: "Hasil Terstruktur & Profesional",
    description:
      "Membantu perusahaan menghasilkan laporan, manajemen data, dan pengelolaan operasional yang rapi serta tervalidasi secara profesional.",
    bgActive: "bg-[#1E3A2B]",
    bgInactive: "bg-[#475569]",
    textColor: "text-white",
  },
];

export default function UniqueValueSection() {
  // State untuk melacak card mana yang sedang terbuka (default index 0 terbuka)
  const [activeId, setActiveId] = useState<number>(1);

  return (
    <section className="w-full bg-white text-[#1E3A2B] py-24 px-6 sm:px-12 md:px-16 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col gap-12">
        
        {/* Header Section: Judul Kiri & Deskripsi Kanan */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1E3A2B] leading-tight">
              Unique Value Proposition of - <br />
              HRIS By Digitalisasi
            </h2>
          </div>
          
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end">
            <div className="bg-[#FFD43B] px-32 py-1.5 rounded-full mb-3 shadow-sm inline-block" />
            <p className="text-xs sm:text-sm text-[#1E3A2B] font-medium leading-relaxed max-w-md text-left lg:text-right">
              HRIS by Digitalisasi mengunggulkan efisiensi pengelolaan SDM melalui otomatisasi administrasi, data real-time, dan akses mandiri karyawan demi tata kelola perusahaan yang transparan dan modern.
            </p>
          </div>
        </div>

        {/* Container Accordion Cards (Desktop & Mobile Responsive) */}
        <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[420px] w-full pt-4">
          {valueItems.map((item) => {
            const isOpen = activeId === item.id;

            return (
              <motion.div
                key={item.id}
                onClick={() => setActiveId(item.id)}
                initial={false}
                animate={{
                  flex: isOpen ? 3.5 : 1, // Card yang aktif akan melebar, yang lain mengecil
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className={`relative rounded-3xl p-8 cursor-pointer overflow-hidden shadow-xl flex flex-col justify-between transition-colors duration-500 min-h-[220px] lg:min-h-full ${
                  isOpen ? "bg-[#1E3A2B] text-white" : `${item.bgInactive} text-neutral-900`
                }`}
              >
                {/* Motif Garis Contour Tipis (Opsional untuk estetika background card tertutup) */}
                {!isOpen && (
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
                )}

                {/* Bagian Atas / Nomor atau Header kecil */}
                <div className="flex justify-between items-center z-10">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${isOpen ? "bg-emerald-800/60 text-emerald-200" : "bg-black/10 text-neutral-800"}`}>
                    0{item.id}
                  </span>
                </div>

                {/* Bagian Konten Teks */}
                <div className="z-10 mt-auto">
                  <h3 className={`text-xl sm:text-2xl font-bold tracking-tight mb-3 ${isOpen ? "text-white" : "text-neutral-900"}`}>
                    {item.title}
                  </h3>

                  {/* Deskripsi hanya muncul dengan animasi halus saat card terbuka (isOpen) */}
                  {isOpen && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                      className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-normal"
                    >
                      {item.description}
                    </motion.p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}