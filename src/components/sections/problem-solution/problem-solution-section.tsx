"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { HelpCircle, Info } from "lucide-react";

export default function ProblemSolutionSection() {
  const [activeTab, setActiveTab] = useState<"problem" | "solution">("problem");

  const problemCards = [
    {
      label: "Problem 1",
      title: "Tingginya Biaya Adopsi Teknologi",
      desc: "Sistem tata kelola operasional modern (seperti HRIS/CRM) yang mahal dan sulit dijangkau bisnis skala kecil-menengah.",
    },
    {
      label: "Problem 2",
      title: "Keterbatasan Staf Spesialis Internal",
      desc: "Sulitnya merekrut serta mengelola tim khusus untuk bidang HR, Digital Marketing, serta Finansial/Pajak secara terpisah.",
    },
  ];

  const solutionCards = [
    {
      label: "Solution 1",
      title: "Layanan Terintegrasi Siap Pakai",
      desc: "Sistem tata kelola operasional modern (seperti HRIS/CRM) yang mahal dan sulit dijangkau bisnis skala kecil-menengah.",
    },
    {
      label: "Solution 2",
      title: "Investasi Efisien & Terjangkau",
      desc: "Tanpa biaya tersembunyi, memberikan fleksibilitas alokasi anggaran sesuai kebutuhan skala bisnis.",
    },
  ];

  return (
    <section className="w-full bg-white text-neutral-900 py-24 px-6 sm:px-12 md:px-16 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col gap-16">
        
        {/* Header: Switch & Judul */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          
          {/* Tombol Tab Switcher */}
          <div className="flex items-center bg-neutral-200/80 p-1.5 rounded-full shadow-inner">
            <button
              onClick={() => setActiveTab("problem")}
              className={`relative px-6 py-2.5 rounded-full font-semibold text-sm transition-colors duration-300 ${
                activeTab === "problem"
                  ? "text-neutral-900"
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              {activeTab === "problem" && (
                <motion.span
                  layoutId="activeTabBadge"
                  className="absolute inset-0 bg-[#FFD43B] rounded-full shadow-md z-0"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">The Problem</span>
            </button>

            <button
              onClick={() => setActiveTab("solution")}
              className={`relative px-6 py-2.5 rounded-full font-semibold text-sm transition-colors duration-300 ${
                activeTab === "solution"
                  ? "text-neutral-900"
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              {activeTab === "solution" && (
                <motion.span
                  layoutId="activeTabBadge"
                  className="absolute inset-0 bg-[#FFD43B] rounded-full shadow-md z-0"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">The Solution</span>
            </button>
          </div>

          {/* Judul Utama */}
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 max-w-xl text-left lg:text-right"
          >
            Pemecahan masalah ini dirancang untuk mengatasi berbagai tantangan umum yang sering dihadapi oleh startup.
          </motion.h2>

        </div>

        {/* Grid Utama 4 Card (2 Kolom: Kiri Problem, Kanan Solution) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12">
          
          {/* KOLOM KIRI: PROBLEM CARDS */}
          <div className="flex flex-col gap-8">
            {problemCards.map((item, index) => {
              const isActive = activeTab === "problem";

              return (
                <motion.div
                  key={`problem-${index}`}
                  animate={{ scale: isActive ? 1 : 0.98 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className={`relative flex rounded-3xl shadow-xl overflow-hidden min-h-[180px] transition-all duration-500 ${
                    index === 1 ? "md:translate-y-8" : ""
                  } ${
                    isActive
                      ? "bg-[#2D5A4C] text-white ring-2 ring-emerald-600/30"
                      : "bg-[#A3A3A3] text-neutral-100 opacity-90"
                  }`}
                >
                  {/* Badge Samping Vertikal */}
                  <div
                    className={`w-12 font-bold text-xs uppercase flex items-center justify-center tracking-widest py-4 select-none [writing-mode:vertical-lr] rotate-180 transition-colors duration-500 ${
                      isActive
                        ? "bg-[#FFD43B] text-neutral-900"
                        : "bg-neutral-600/80 text-neutral-200"
                    }`}
                  >
                    {item.label}
                  </div>

                  {/* Isi Kartu */}
                  <div className="flex-1 p-6 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-2">
                      <HelpCircle
                        className={`w-5 h-5 transition-colors duration-500 ${
                          isActive ? "text-amber-300" : "text-neutral-200"
                        }`}
                      />
                      <h3
                        className={`text-lg font-bold transition-colors duration-500 ${
                          isActive ? "text-white" : "text-white/90"
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed transition-colors duration-500 ${
                        isActive ? "text-emerald-100/90" : "text-neutral-100/80"
                      }`}
                    >
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* KOLOM KANAN: SOLUTION CARDS */}
          <div className="flex flex-col gap-8">
            {solutionCards.map((item, index) => {
              const isActive = activeTab === "solution";

              return (
                <motion.div
                  key={`solution-${index}`}
                  animate={{ scale: isActive ? 1 : 0.98 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className={`relative flex rounded-3xl shadow-xl overflow-hidden min-h-[180px] transition-all duration-500 ${
                    index === 1 ? "md:translate-y-8" : ""
                  } ${
                    isActive
                      ? "bg-[#2D5A4C] text-white ring-2 ring-emerald-600/30"
                      : "bg-[#A3A3A3] text-neutral-100 opacity-90"
                  }`}
                >
                  {/* Badge Samping Vertikal */}
                  <div
                    className={`w-12 font-bold text-xs uppercase flex items-center justify-center tracking-widest py-4 select-none [writing-mode:vertical-lr] rotate-180 transition-colors duration-500 ${
                      isActive
                        ? "bg-[#FFD43B] text-neutral-900"
                        : "bg-neutral-600/80 text-neutral-200"
                    }`}
                  >
                    {item.label}
                  </div>

                  {/* Isi Kartu */}
                  <div className="flex-1 p-6 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-2">
                      <Info
                        className={`w-5 h-5 transition-colors duration-500 ${
                          isActive ? "text-amber-300" : "text-neutral-200"
                        }`}
                      />
                      <h3
                        className={`text-lg font-bold transition-colors duration-500 ${
                          isActive ? "text-white" : "text-white/90"
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed transition-colors duration-500 ${
                        isActive ? "text-emerald-100/90" : "text-neutral-100/80"
                      }`}
                    >
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}