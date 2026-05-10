import { motion } from "framer-motion";

export default function AboutHero() {
  // Variants for staggered container (Heading Wave)
  const waveContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  // Variants for individual words in the wave
  const waveItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 12, stiffness: 100 },
    },
  };

  // Variants for standard fade-up elements (Text & Badges)
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    },
  };

  return (
    <section className="w-full bg-white py-20 px-5 sm:px-8 md:px-12 lg:px-20 overflow-hidden relative">
      {/* Decorative Background Element */}
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-[#2f66c9]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center relative z-10">
        
        {/* Left Content - Headings */}
        <div className="lg:col-span-5 flex flex-col items-start">
          
          {/* About Us Badge */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2f66c9]/30 bg-white mb-6 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#2f66c9] animate-pulse"></span>
            <span className="text-[13px] sm:text-[14px] font-semibold text-[#2f66c9] uppercase tracking-wider">
              About Us
            </span>
          </motion.div>

          {/* Animated Wave Heading */}
          <motion.h2
            variants={waveContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="text-black font-bold leading-[1.1] text-[36px] sm:text-[45px] md:text-[55px] xl:text-[60px]"
          >
            <motion.span variants={waveItemVariants} className="inline-block">Who</motion.span>{" "}
            <motion.span variants={waveItemVariants} className="inline-block">We</motion.span>{" "}
            <span className="text-[#2f66c9]">
              <motion.span variants={waveItemVariants} className="inline-block">Are</motion.span>
            </span>
          </motion.h2>
        </div>

        {/* Right Content - Paragraphs */}
        <div className="lg:col-span-7 flex flex-col gap-6 lg:border-l-2 lg:border-[#2f66c9]/20 lg:pl-10">
          
          <motion.p
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="text-black leading-[1.6] tracking-wide text-[15px] sm:text-[17px] md:text-[19px] text-justify md:text-left"
          >
            <strong className="font-semibold text-[#2f66c9]">Nexvora Systems</strong> is built by a team of professionals who enjoy solving problems through
            technology. We come from different technical backgrounds, but share a common goal—to create solutions that are useful in real business environments.
          </motion.p>
          
          <motion.p
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="text-gray-800 leading-[1.6] tracking-wide text-[15px] sm:text-[17px] md:text-[19px] text-justify md:text-left"
          >
            We understand that technology should support your work, not make it more complicated. That’s why we focus on building systems that are simple to use, easy to manage, and adaptable as your business grows.
          </motion.p>
          
        </div>
        
      </div>
    </section>
  );
}