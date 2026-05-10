import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const workCategories = [
  {
    id: "01",
    title: "Corporate Websites",
    desc: "Business and corporate websites.",
    bg: "bg-gradient-to-br from-gray-900 to-gray-800",
  },
  {
    id: "02",
    title: "Custom web applications",
    desc: "Custom web applications built for speed, responsiveness, and complex functionality.",
    bg: "bg-gradient-to-br from-[#1a2a40] to-[#0f172a]",
  },
  {
    id: "03",
    title: "ERP Systems",
    desc: "Comprehensive ERP systems for seamless operational management and resource planning.",
    bg: "bg-gradient-to-br from-[#2f66c9] to-[#1e40af]",
  },
  {
    id: "04",
    title: "AI-Based Tools",
    desc: "Intelligent AI-based tools for automation, process optimization, and data insights.",
    bg: "bg-gradient-to-br from-slate-800 to-gray-900",
  },
  {
    id: "05",
    title: "Product Development",
    desc: "End-to-end product development to help startups turn ideas into reality.",
    bg: "bg-gradient-to-br from-gray-800 to-[#1e293b]",
  },
];

export default function OurWorkSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Text wave animation variants
  const waveContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const waveItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 12, stiffness: 100 },
    },
  };

  return (
    <section className="w-full bg-white py-20 lg:py-24 px-5 sm:px-8 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* =======================
            HEADER & INTRO 
        ======================= */}
        <div className="text-center mb-10 lg:mb-12 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2f66c9]/30 bg-[#f8f9fb] mb-6 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#2f66c9] animate-pulse"></span>
            <span className="text-[13px] sm:text-[14px] font-semibold text-[#2f66c9] uppercase tracking-wider">
              Experience & Expertise
            </span>
          </motion.div>

          <motion.h2
            variants={waveContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-black font-bold leading-[1.1] text-[32px] sm:text-[45px] md:text-[55px] mb-6"
          >
            <motion.span variants={waveItemVariants} className="inline-block">Our</motion.span>{" "}
            <span className="text-[#2f66c9]">
              <motion.span variants={waveItemVariants} className="inline-block">Work</motion.span>
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-gray-600 leading-[1.6] tracking-wide text-[15px] sm:text-[18px] md:text-[20px]"
          >
            Over time, we have worked on different types of projects across various industries. Our experience includes:
          </motion.p>
        </div>

        {/* =======================
            EXPANDABLE GALLERY
        ======================= */}
        {/* Notice: No fixed height on the container for mobile anymore. 
          Desktop gets a fixed lg:h-[500px] to contain the horizontal expansion.
        */}
        <div className="w-full flex flex-col lg:flex-row gap-3 sm:gap-4 mb-16 lg:h-[200px]">
          {workCategories.map((item, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={item.id}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                className={`
                  relative overflow-hidden rounded-[1.25rem] sm:rounded-[2rem] cursor-pointer group flex-shrink-0
                  transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]
                  ${isActive 
                    ? "h-[300px] sm:h-[350px] lg:h-full lg:flex-[5]" 
                    : "h-[80px] sm:h-[100px] lg:h-full lg:flex-[1]"
                  }
                  ${item.bg}
                `}
              >
                {/* Internal Overlay to darken inactive cards slightly */}
                <div 
                  className={`absolute inset-0 bg-black transition-opacity duration-500 pointer-events-none ${isActive ? 'opacity-0' : 'opacity-40'}`}
                />

                {/* Content Container */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-8 flex flex-col justify-end">
                  
                  <div className="flex items-center gap-3 sm:gap-4">
                    {/* Index Number */}
                    <span className={`
                      font-bold font-mono transition-colors duration-300
                      ${isActive ? "text-[#4a7fdb] text-3xl sm:text-2xl" : "text-white/50 text-3xl sm:text-6xl"}
                    `}>
                      {item.id}
                    </span>

                    {/* Title */}
                    <h3 className={`
                      font-bold text-white transition-all duration-300 w-full
                      ${isActive 
                        ? "text-[20px] sm:text-[24px] lg:text-[28px] whitespace-normal" 
                        : "text-[16px] sm:text-[20px] truncate"
                      }
                    `}>
                      {item.title}
                    </h3>
                  </div>

                  {/* Description fades in only when active */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: "auto", marginTop: 12 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.4 }}
                        className="origin-bottom overflow-hidden"
                      >
                        <p className="text-gray-200 leading-relaxed text-[14px] sm:text-[15px] md:text-[16px] max-w-lg">
                          {item.desc}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </div>
            );
          })}
        </div>

        {/* =======================
            OUTRO
        ======================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-[#f8f9fb] border border-[#2f66c9]/10 rounded-2xl p-6 sm:p-8 max-w-4xl text-center shadow-sm"
        >
          <p className="text-black font-medium leading-[1.6] tracking-wide text-[15px] sm:text-[18px]">
            Each project has helped us learn and improve, allowing us to deliver <span className="text-[#2f66c9] font-bold">better solutions every time.</span>
          </p>
        </motion.div>

      </div>
    </section>
  );
}