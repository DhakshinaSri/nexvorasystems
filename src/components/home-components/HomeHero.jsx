import { motion } from "framer-motion";
import BgImage from "@/assets/heroImg.png";

export default function HomeHero() {
  // Variants for staggered heading wave
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // Slightly slower wave for the main hero text
        delayChildren: 0.3,    // Waits for the badge to drop in first
      },
    },
  };

  const waveItemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 14, stiffness: 100 },
    },
  };

  return (
    <section className="w-full bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto relative flex flex-col items-center justify-center px-5 sm:px-8 md:px-12 lg:px-20 py-24 lg:min-h-screen text-center">

        {/* Rotating Background Image */}
        <div className="absolute inset-0 flex items-center justify-center z-0">
          <motion.img
            src={BgImage}
            alt="Hero Shape"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: 0.35, // Matches your original opacity-35 class
              scale: 1,
              rotate: 360 
            }}
            transition={{
              opacity: { duration: 1.5, ease: "easeOut" },
              scale: { duration: 1.5, ease: "easeOut" },
              rotate: { duration: 30, repeat: Infinity, ease: "linear" } // Replaces animate-spin-slow
            }}
            className="w-[340px] sm:w-[420px] md:w-[420px] lg:w-[620px] xl:w-[720px] object-contain"
          />
        </div>

        {/* Text Content */}
        <div className="relative z-10 flex flex-col items-center">

          {/* Badge - Drops in with a slight spring bounce */}
          <motion.div 
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 12, delay: 0.1 }}
            className="inline-flex items-center justify-center border-2 border-black rounded-full px-6 sm:px-8 py-2 mb-6 bg-[#efefef]/80 backdrop-blur-sm"
          >
            <span className="text-sm sm:text-base md:text-lg font-semibold tracking-wide text-black">
              Nexvora Systems
            </span>
          </motion.div>

          {/* Heading - Staggered wave entry */}
          <motion.h1 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            viewport={{ once: false }}
            className="text-black font-bold leading-[1] text-[30px] sm:text-[40px] md:text-[50px] lg:text-[65px] xl:text-[70px] max-w-6xl"
          >
            <motion.span variants={waveItemVariants} className="inline-block">Building</motion.span>{" "}
            <motion.span variants={waveItemVariants} className="inline-block">Technology</motion.span>{" "}
            <motion.span variants={waveItemVariants} className="inline-block">That</motion.span>
            <br />
            <motion.span variants={waveItemVariants} className="inline-block">Works</motion.span>{" "}
            <motion.span variants={waveItemVariants} className="inline-block">for</motion.span>{" "}
            <motion.span variants={waveItemVariants} className="inline-block">People</motion.span>
          </motion.h1>
          
        </div>
      </div>
    </section>
  );
}