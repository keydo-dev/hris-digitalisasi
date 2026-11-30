"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface ValueItem {
  id: number;
  title: string;
  description: string;
  bgColor: string;
  textColor: string;
  descColor: string;
  badgeClass: string;
}

const valueItems: ValueItem[] = [
  {
    id: 1,
    title: "All-in-One Solution",
    description:
      "Solusi lintas divisi (HR, Marketing, & Pajak) yang terintegrasi penuh tanpa perlu mengelola banyak vendor berbeda.",
    bgColor: "bg-[#1E3A2B]",
    textColor: "text-white",
    descColor: "text-emerald-100/90",
    badgeClass: "bg-white/15 text-white",
  },
  {
    id: 2,
    title: "Transparan & Terjangkau",
    description:
      "Memberikan kejelasan struktur biaya tanpa ada biaya tersembunyi, dirancang ramah untuk anggaran bisnis skala kecil hingga menengah.",
    bgColor: "bg-[#E3AB23]",
    textColor: "text-[#1E3A2B]",
    descColor: "text-[#1E3A2B]/90",
    badgeClass: "bg-black/10 text-[#1E3A2B]",
  },
  {
    id: 3,
    title: "Bahasa Praktis & Solutif",
    description:
      "Penyampaian informasi dan fitur sistem menggunakan bahasa yang mudah dipahami sehari-hari tanpa istilah teknis yang rumit.",
    bgColor: "bg-[#98AEAB]",
    textColor: "text-[#1E3A2B]",
    descColor: "text-[#1E3A2B]/90",
    badgeClass: "bg-black/10 text-[#1E3A2B]",
  },
  {
    id: 4,
    title: "Hasil Terstruktur & Profesional",
    description:
      "Membantu perusahaan menghasilkan laporan, manajemen data, dan pengelolaan operasional yang rapi serta tervalidasi secara profesional.",
    bgColor: "bg-[#7E7047]",
    textColor: "text-white",
    descColor: "text-white/90",
    badgeClass: "bg-white/15 text-white",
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
            <div className="bg-[#FFD43B] px-60 py-4.5 rounded-full mb-3 shadow-sm inline-block" />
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
                  flex: isOpen ? 3.5 : 0.85,
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className={`relative rounded-3xl p-6 lg:p-7 cursor-pointer overflow-hidden shadow-xl flex flex-col justify-between min-h-[160px] lg:min-h-full ${item.bgColor} ${item.textColor}`}
              >
                {/* Motif titik halus */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

                {/* Nomor / Badge Atas */}
                <div className="flex justify-between items-center z-10">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${item.badgeClass}`}>
                    0{item.id}
                  </span>
                </div>

                {/* Bagian Konten Teks */}
                <div
                  className={`z-10 mt-auto flex ${
                    isOpen
                      ? "flex-col items-start"
                      : "flex-row lg:flex-col items-center lg:items-center justify-between lg:justify-end h-full pt-4"
                  }`}
                >
                  <h3
                    className={`text-xl sm:text-2xl font-bold tracking-tight ${
                      isOpen
                        ? "mb-3 text-left"
                        : "lg:[writing-mode:vertical-rl] lg:rotate-180 lg:whitespace-nowrap lg:my-auto"
                    }`}
                  >
                    {item.title}
                  </h3>

                  {/* Deskripsi hanya muncul saat card terbuka */}
                  {isOpen && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.1 }}
                      className={`text-xs sm:text-sm leading-relaxed font-normal ${item.descColor}`}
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