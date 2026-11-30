"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function VisionMissionSection() {
  const [hoveredCard, setHoveredCard] = useState<"vision" | "mission" | null>(null);

  return (
    <section id="our-vision" className="w-full bg-[#A2B8B0] text-[#1E3A2B] py-24 px-6 sm:px-12 md:px-16 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col gap-12">
        
        {/* Judul */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight uppercase font-mono text-[#1E3A2B] leading-none">
            VISION & MISSION
          </h2>
        </motion.div>

        {/* Grid Konten */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Story Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 relative rounded-3xl bg-white/80 backdrop-blur-md shadow-xl p-8 flex flex-col justify-between overflow-hidden min-h-[450px]"
          >
            {/* Gambar */}
            <div className="relative w-full h-[320px] rounded-2xl overflow-hidden mb-6 bg-neutral-200">
              <Image
                src="/images/our-vision.png"
                alt="Our Story"
                fill
                className="object-cover object-center"
              />
            </div>

            <div>
              <h3 className="text-lg font-bold text-neutral-900 mb-1">Our Story</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Perjalanan kami dalam membangun solusi digital terintegrasi untuk mendukung kemajuan UMKM di Indonesia.
              </p>
            </div>
          </motion.div>

          {/* Vision & Mission */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* VISION */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onHoverStart={() => setHoveredCard("vision")}
              onHoverEnd={() => setHoveredCard(null)}
              animate={{
                opacity: hoveredCard === "mission" ? 0.45 : 1,
                scale: hoveredCard === "vision" ? 1.02 : 1,
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="rounded-3xl bg-[#1E3A2B] text-white p-7 shadow-xl cursor-pointer transition-shadow duration-300 flex-1 flex flex-col justify-start min-h-[210px]"
            >
              <h4 className="text-lg font-bold text-white mb-2">Our Vision</h4>
              <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                Menjadi mitra digitalisasi utama yang paling solutif, adaptif, dan terjangkau bagi UMKM serta bisnis rintisan di seluruh Indonesia.
              </p>
            </motion.div>

            {/* MISSION */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onHoverStart={() => setHoveredCard("mission")}
              onHoverEnd={() => setHoveredCard(null)}
              animate={{
                opacity: hoveredCard === "vision" ? 0.45 : 1,
                scale: hoveredCard === "mission" ? 1.02 : 1,
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="rounded-3xl bg-white/90 backdrop-blur-md text-[#1E3A2B] p-7 shadow-xl cursor-pointer transition-shadow duration-300 shrink-0"
            >
              <h4 className="text-lg font-bold text-neutral-900 mb-3">Our Mission</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 leading-relaxed list-disc list-inside">
                <li><span className="font-semibold">Fondasi Operasional:</span> Mengoptimalkan tata kelola internal dan otomatisasi sistem perusahaan.</li>
                <li><span className="font-semibold">Pertumbuhan Penjualan:</span> Menyusun strategi branding dan pemasaran digital yang tepat sasaran.</li>
                <li><span className="font-semibold">Kepatuhan & Keuangan:</span> Menyediakan solusi finansial dan pelaporan pajak yang transparan serta akuntabel.</li>
              </ul>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}