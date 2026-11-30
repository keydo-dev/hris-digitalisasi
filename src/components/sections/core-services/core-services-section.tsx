"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Settings, Megaphone, Wallet } from "lucide-react";

interface ServiceItem {
  id: number;
  title: string;
  icon: React.ReactNode;
  image: string;
  points: string[];
}

const servicesData: ServiceItem[] = [
  {
    id: 1,
    title: "HR dan Operasional",
    icon: <Settings className="w-5 h-5" />,
    image: "/images/core-service-img-1.png",
    points: [
      "Digitalisasi Sistem HR (Absensi, Cuti, Payroll)",
      "Penyusunan Fondasi HR (Visi Misi, SOP, Jobdesc, KPI, Training, Team Building)",
      "Integration CRM & WhatsApp Chatbot",
    ],
  },
  {
    id: 2,
    title: "Marketing dan Branding",
    icon: <Megaphone className="w-5 h-5" />,
    image: "/images/core-service-img-2.png",
    points: [
      "Desain Logo & Brand Identity",
      "Marketing Tools (Flyer, Brochure, Banner, dll.)",
      "Management Media Sosial & Digital Ads",
    ],
  },
  {
    id: 3,
    title: "Finansial dan Pajak",
    icon: <Wallet className="w-5 h-5" />,
    image: "/images/core-service-img-3.png",
    points: [
      "Perhitungan & Pelaporan Pajak Perorangan",
      "Perhitungan & Pelaporan Pajak Badan Usaha",
    ],
  },
];

export default function CoreServicesSection() {
  const [activeId, setActiveId] = useState<number>(1);

  return (
    <section id="core-service" className="w-full bg-white text-neutral-900 py-24 px-6 sm:px-12 md:px-16 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-center gap-14">
        
        {/* Header Section */}
        <div className="text-center flex flex-col items-center gap-2">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1E3A2B]">
            Core Services
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 font-medium max-w-md">
            Kami memiliki 3 pilar layanan inti yang terbagi lagi menjadi beberapa cabang
          </p>
        </div>

        {/* Container 3 Card dengan items-end agar tumbuh dari bawah ke atas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full items-end md:min-h-[460px]">
          {servicesData.map((item) => {
            const isActive = activeId === item.id;

            return (
              <motion.div
                key={item.id}
                onMouseEnter={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
                layout
                transition={{ duration: 0.5, type: "spring", stiffness: 300, damping: 30 }}
                className={`relative rounded-3xl p-6 cursor-pointer flex flex-col justify-between shadow-lg border transition-colors duration-300 ${
                  isActive
                    ? "bg-[#FFD43B] border-amber-400 text-neutral-900 shadow-xl min-h-[460px]"
                    : "bg-[#F3F4F6] border-neutral-200 text-neutral-800 hover:bg-[#EAECEE] min-h-[180px]"
                }`}
              >
                <AnimatePresence mode="wait">
                  {isActive ? (
                    /* KONTEN KETIKA CARD AKTIF (MEMANJANG KE ATAS) */
                    <motion.div
                      key="active-content"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col h-full justify-between w-full"
                    >
                      <div>
                        {/* Gambar Ilustrasi */}
                        <div className="relative w-full h-[170px] rounded-2xl overflow-hidden mb-5 shadow-sm bg-white">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover object-center"
                          />
                        </div>

                        {/* Icon & Judul */}
                        <div className="flex items-center gap-2.5 mb-3">
                          <div className="p-2 rounded-xl bg-neutral-900/10 text-neutral-900">
                            {item.icon}
                          </div>
                          <h3 className="text-lg font-bold tracking-tight text-[#1E3A2B]">
                            {item.title}
                          </h3>
                        </div>

                        {/* List Poin Layanan */}
                        <ul className="space-y-2 text-xs sm:text-sm text-neutral-800 leading-relaxed list-disc list-inside">
                          {item.points.map((point, idx) => (
                            <li key={idx} className="font-normal">
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : (
                    /* KONTEN KETIKA CARD TIDAK AKTIF (RATA BAWAH & PENDEK) */
                    <motion.div
                      key="inactive-content"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col h-full justify-end py-2"
                    >
                      <div className="p-2.5 rounded-2xl bg-neutral-200 text-neutral-700 w-fit mb-3">
                        {item.icon}
                      </div>
                      <h3 className="text-lg font-bold tracking-tight text-[#1E3A2B]">
                        {item.title}
                      </h3>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}