import React from "react";
import { motion } from "framer-motion";

const processSteps = [
  {
    id: "01",
    title: "Understanding Requirements",
    desc: "Every successful project begins with a clear understanding of the problem. We take time to learn about your business, your challenges, and your expectations.",
  },
  {
    id: "02",
    title: "Planning & Strategy",
    desc: "Based on your requirements, we create a structured plan that outlines the approach, timeline, and key milestones. This helps ensure that the project stays on track.",
  },
  {
    id: "03",
    title: "Design & Development",
    desc: "Our team works on creating the design and developing the solution with a focus on usability, performance, and reliability.",
  },
  {
    id: "04",
    title: "Testing & Quality Check",
    desc: "Before delivery, we thoroughly test the solution to ensure that it works smoothly and meets all requirements.",
  },
  {
    id: "05",
    title: "Deployment & Support",
    desc: "We help you launch your solution and continue to provide support to ensure everything runs without issues.",
  },
];

export default function ProcessSection() {
  // Variants for heading text wave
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
    <section className="w-full bg-[#2f66c906] py-24 px-5 sm:px-8 md:px-12 lg:px-20 overflow-hidden relative">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Heading */}
        <div className="text-center mb-16 lg:mb-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2f66c9]/30 bg-[#f8f9fb] mb-4 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#2f66c9] animate-pulse"></span>
            <span className="text-[14px] font-semibold text-[#2f66c9] uppercase tracking-wider">
              How We Work
            </span>
          </motion.div>
          
          <motion.h2
            variants={waveContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="text-black font-bold text-[36px] sm:text-[45px] md:text-[55px] leading-tight"
          >
            <motion.span variants={waveItemVariants} className="inline-block">Our</motion.span>{" "}
            <span className="text-[#2f66c9]">
              <motion.span variants={waveItemVariants} className="inline-block">Process</motion.span>
            </span>
          </motion.h2>
        </div>

        {/* Timeline Container */}
        <div className="relative w-full max-w-5xl mx-auto">
          {processSteps.map((step, index) => {
            const isEven = index % 2 === 0;
            const isLast = index === processSteps.length - 1;

            return (
              <div 
                key={index} 
                className={`relative flex w-full ${isLast ? "pb-0" : "pb-16 md:pb-24"}`}
              >
                {/* SVG Curved Path connecting to the next node 
                  - Desktop: Alternates curving right ')' and left '('
                  - Mobile: Straight vertical line down the left side
                */}
                {!isLast && (
                  <div className="absolute top-6 left-8 md:left-1/2 -translate-x-1/2 w-8 md:w-64 h-full z-0">
                    
                    {/* Desktop Curved Zigzag */}
                    <svg 
                      className="hidden md:block w-full h-full overflow-visible" 
                      viewBox="0 0 100 100" 
                      preserveAspectRatio="none"
                    >
                      <motion.path
                        d={isEven 
                          ? "M 50 0 C 100 30, 100 70, 50 100" // Curves Right
                          : "M 50 0 C 0 30, 0 70, 50 100"     // Curves Left
                        }
                        fill="transparent"
                        stroke="#2f66c9"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                        vectorEffect="non-scaling-stroke"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 0.4 }}
                        viewport={{ once: false, margin: "-100px" }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                      />
                    </svg>

                    {/* Mobile Straight Line */}
                    <svg 
                      className="block md:hidden w-full h-full overflow-visible" 
                      viewBox="0 0 10 100" 
                      preserveAspectRatio="none"
                    >
                      <motion.path
                        d="M 5 0 L 5 100"
                        fill="transparent"
                        stroke="#2f66c9"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                        vectorEffect="non-scaling-stroke"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 0.4 }}
                        viewport={{ once: false, margin: "-100px" }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                      />
                    </svg>
                  </div>
                )}

                {/* Step Node (Circle) */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: false, margin: "-50px" }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
                  className="absolute top-0 left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 bg-white border-[3px] border-[#2f66c9] rounded-full flex items-center justify-center z-20 shadow-[0_0_15px_rgba(47,102,201,0.2)]"
                >
                  <span className="text-[#2f66c9] font-bold text-sm">
                    {step.id}
                  </span>
                </motion.div>

                {/* Card Container - Alternates sides on Desktop, always right on Mobile */}
                <div 
                  className={`w-full flex ${isEven ? "md:justify-start" : "md:justify-end"}`}
                >
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, margin: "-50px" }}
                    transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
                    // Mobile width accounts for the left-aligned node. Desktop width is exactly 50% minus padding for the center node.
                    className={`
                      w-full pl-24 pr-4 md:px-0 md:w-1/2 relative
                      ${isEven ? "md:pr-16 lg:pr-24" : "md:pl-16 lg:pl-24"}
                    `}
                  >
                    {/* Content Card */}
                    <div className="bg-[#f8f9fb] border border-gray-100 rounded-[2rem] p-8 sm:p-10 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-shadow duration-300 relative overflow-hidden group">
                      
                      {/* Big Background Number */}
                      <span className="absolute -top-4 -right-2 text-[100px] font-black text-[#2f66c9] opacity-5 select-none transition-transform duration-500 group-hover:scale-110">
                        {step.id}
                      </span>

                      <div className="relative z-10">
                        <h3 className="text-black font-bold text-[20px] sm:text-[24px] mb-4">
                          {step.title}
                        </h3>
                        <p className="text-gray-600 leading-[1.6] tracking-wide text-[15px] sm:text-[16px] text-justify md:text-left">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}