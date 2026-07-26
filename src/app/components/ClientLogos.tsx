"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const clients = [
  { file: "01_HP.jpg", name: "HP" },
  { file: "02_FRE.jpg", name: "Freudenberg" },
  { file: "03_EMERSON.jpg", name: "Emerson" },
  { file: "04_S.jpg", name: "Schaffner" },
  { file: "05_CAT.jpg", name: "Caterpillar" },
  { file: "06_TTK.jpg", name: "TTK" },
  { file: "07_SIEMENS.jpg", name: "Siemens" },
  { file: "09_MIDAS.jpg", name: "Midas Safety" },
  { file: "10_BULL MACHINE.jpg", name: "Bull" },
  { file: "11_ponvandu.jpg", name: "Ponvandu" },
  { file: "12_sethu.jpg", name: "Sethu Institute of Technology" },
  { file: "13_kamraj.jpg", name: "Kamraj College of Engineering" },
  { file: "14_pandian chemicals.jpg", name: "Pandian Chemicals" },
  { file: "15_kalpataru.jpg", name: "Kalpataru Chemicals" },
  { file: "16_hitech.jpg", name: "Hitech" },
  { file: "17_tntc.jpg", name: "TNTC" },
  { file: "18_tangedco.jpg", name: "TANGEDCO" },
  { file: "19_loyal textile.jpg", name: "Loyal Textile Mills" },
  { file: "20_stanard.jpg", name: "Standard" },
  { file: "21_alagappa nadar.jpg", name: "Alagappa" },
  { file: "22_ashok leyland.jpg", name: "Ashok Leyland" },
  { file: "23_pushpam.jpg", name: "Pushpam Groups" },
  { file: "24_ims.jpg", name: "Institute of Mathematical Sciences" },
];

// Split into two rows for a layered, slower marquee effect
const rowA = clients.filter((_, i) => i % 2 === 0);
const rowB = clients.filter((_, i) => i % 2 !== 0);

function LogoRow({
  items,
  reverse = false,
  duration = 32,
}: {
  items: typeof clients;
  reverse?: boolean;
  duration?: number;
}) {
  const track = [...items, ...items]; // duplicate for seamless loop

  return (
    <div className="overflow-hidden relative">
      {/* Edge fade masks */}
      <div
        className="absolute left-0 top-0 bottom-0 w-16 md:w-28 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to right, #FFFFFF, transparent)",
        }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-16 md:w-28 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, #FFFFFF, transparent)" }}
      />

      <motion.div
        className="flex items-center gap-10 md:gap-14 w-max"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {track.map((c, i) => (
          <div
            key={`${c.file}-${i}`}
            className="flex-shrink-0 flex items-center justify-center group"
            style={{ width: 130, height: 64 }}
          >
            <div className="relative w-full h-full opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300">
              <Image
                src={`/images/clients/${c.file}`}
                alt={c.name}
                fill
                sizes="130px"
                className="object-contain"
              />
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function ClientLogos() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      className="section-pad-sm relative overflow-hidden"
      style={{ background: "#FFFFFF", borderTop: "1px solid #E5E0D6" }}
      ref={ref}
    >
      <div className="container-xl">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p
            className="label-mono text-[#E8720A] mb-3"
            style={{ fontSize: "9px" }}
          >
            Trusted By
          </p>
          <h2
            className="text-xl md:text-2xl font-black text-foreground tracking-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            Industry Leaders &amp; Institutions
          </h2>
        </motion.div>
      </div>

      <motion.div
        className="space-y-6"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <LogoRow items={rowA} duration={30} />
        <LogoRow items={rowB} reverse duration={34} />
      </motion.div>
    </section>
  );
}
