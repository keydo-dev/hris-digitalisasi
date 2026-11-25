"use client";

import React from "react";
import { motion } from "framer-motion";

export default function MarqueeSection() {
  const items = [
    "HRIS BY DIGITALISASI",
    "HRIS BY DIGITALISASI",
    "HRIS BY DIGITALISASI",
    "HRIS BY DIGITALISASI",
  ];

  return (
    <div className="relative w-full overflow-hidden bg-emerald-800 py-3.5 border-y border-emerald-700/50 select-none">
      <motion.div
        className="flex whitespace-nowrap items-center gap-6"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 15, // Ubah durasi jika ingin lebih cepat/lambat
        }}
      >
        {/* Render 2x set array agar loop terlihat tidak terputus (seamless) */}
        {[...items, ...items].map((text, index) => (
          <div key={index} className="flex items-center gap-6 shrink-0">
            <span className="text-white font-extrabold tracking-wider text-lg sm:text-xl uppercase font-mono">
              {text}
            </span>
            {/* Icon Bintang Kuning */}
            <span className="text-amber-400 text-lg sm:text-xl">⭐</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}