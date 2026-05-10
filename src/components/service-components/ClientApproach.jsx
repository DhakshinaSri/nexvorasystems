import React from "react";
import { motion } from "framer-motion";

export default function ClientApproach() {
  // Variants for staggered container (Heading Wave)
  const waveContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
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

  // Variants for text fade-ups
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    },
  };

  return (
    <section className="relative w-full py-24 px-5 sm:px-8 md:px-12 lg:px-20 bg-[#163878] overflow-hidden flex justify-center items-center">
      
      {/* =========================================
          BACKGROUND EFFECTS (Ambient Glows)
      ========================================= */}
      {/* Top Left Blue Glow */}
      <div className="absolute -top-[20%] -left-[10%] w-[500px] h-[500px] bg-[#2f66c9] rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-pulse"></div>
      
      {/* Bottom Right Light Blue Glow */}
      <div className="absolute -bottom-[20%] -right-[10%] w-[400px] h-[400px] bg-[#4a7fdb] rounded-full mix-blend-screen filter blur-[120px] opacity-10"></div>

      {/* Grid Pattern Overlay for a "Tech" feel */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50 z-0"></div>

      {/* =========================================
          MAIN CONTENT CONTAINER (Glassmorphism)
      ========================================= */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 w-full max-w-5xl bg-white/5 border border-white/10 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-14 lg:p-20 backdrop-blur-md shadow-2xl flex flex-col items-center text-center"
      >
        
        {/* Badge */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 mb-8 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-[#4a7fdb] shadow-[0_0_10px_#4a7fdb]"></span>
          <span className="text-[13px] sm:text-[14px] font-semibold text-gray-200 uppercase tracking-wider">
            Client Approach
          </span>
        </motion.div>

        {/* Animated Heading (The core statement) */}
        <motion.h2
          variants={waveContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-white font-bold leading-[1.15] text-[32px] sm:text-[45px] md:text-[55px] max-w-4xl mb-12"
        >
          <motion.span variants={waveItemVariants} className="inline-block">We</motion.span>{" "}
          <motion.span variants={waveItemVariants} className="inline-block">believe</motion.span>{" "}
          <motion.span variants={waveItemVariants} className="inline-block">that</motion.span>{" "}
          <motion.span variants={waveItemVariants} className="inline-block">every</motion.span>{" "}
          <motion.span variants={waveItemVariants} className="inline-block">project</motion.span>{" "}
          <motion.span variants={waveItemVariants} className="inline-block">is</motion.span>{" "}
          <motion.span variants={waveItemVariants} className="inline-block">a</motion.span>{" "}
          <motion.span variants={waveItemVariants} className="inline-block">partnership.</motion.span>
        </motion.h2>

        {/* Animated Divider Line */}
        <motion.div 
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: "80px", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="h-[2px] bg-gradient-to-r from-transparent via-[#4a7fdb] to-transparent mb-12"
        ></motion.div>

        {/* Body Paragraphs */}
        <div className="flex flex-col gap-6 max-w-3xl">
          <motion.p
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-gray-300 leading-relaxed tracking-wide text-[16px] sm:text-[18px] md:text-[20px] font-light"
          >
            Our focus is not just on completing the work, but on understanding your goals and supporting your journey.
          </motion.p>
          
          <motion.p
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="text-gray-300 leading-relaxed tracking-wide text-[16px] sm:text-[18px] md:text-[20px] font-light"
          >
            We value long-term relationships and aim to be a reliable partner you can trust whenever you need technology support.
          </motion.p>
        </div>

      </motion.div>
    </section>
  );
}