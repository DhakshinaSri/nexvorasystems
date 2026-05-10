import { motion } from "framer-motion";
import MobileImg from "@/assets/heroimg3.png";

export default function MainSection2() {
  // Variants for staggered container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12, // Creates the wave effect by delaying each word
        delayChildren: 0.1,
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

  // Variants for fade-up elements
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="w-full bg-white py-20 px-5 sm:px-8 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left Content */}
        <div className="text-center lg:text-left">
          
          {/* Wave Heading */}
          <motion.h2
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-50px" }}
            className="text-black font-bold leading-[1.05] text-[24px] sm:text-[30px] md:text-[36px] lg:text-[36px] xl:text-[45px]"
          >
            {/* Wrapping each word in a motion.span to create the wave */}
            <motion.span variants={waveItemVariants} className="inline-block">We</motion.span>{" "}
            <motion.span variants={waveItemVariants} className="inline-block">Turn</motion.span>{" "}
            <motion.span variants={waveItemVariants} className="inline-block text-[#4a7fdb]">Ideas</motion.span>{" "}
            <motion.span variants={waveItemVariants} className="inline-block">Into</motion.span>
            <br />
            <motion.span variants={waveItemVariants} className="inline-block text-[#4a7fdb]">Practical</motion.span>{" "}
            <motion.span variants={waveItemVariants} className="inline-block text-[#4a7fdb]">Digital</motion.span>{" "}
            <motion.span variants={waveItemVariants} className="inline-block text-[#4a7fdb]">Solutions</motion.span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="mt-8 text-black leading-[1.4] text-[14px] sm:text-[16px] md:text-[18px] lg:text-[18px] max-w-4xl text-justify"
          >
            Every business has its own challenges, and there is no one-size-fits-all
            solution. That’s why we take time to understand your requirements and
            create systems that align with your goals. Whether it’s a website, an
            AI-based tool, or a complete ERP system, our aim is to make your work
            simpler and more efficient.
          </motion.p>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center lg:justify-end">
          
          {/* Glow Effect */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="absolute w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] bg-white rounded-full blur-3xl opacity-50 z-0"
            // Note: Added a subtle generic tailwind background for the glow to be visible, tweak as needed!
          ></motion.div>

          {/* Mobile Image with Entry and Floating Animation */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
            className="relative z-10 w-[280px] sm:w-[290px] md:w-[320px] lg:w-[360px] xl:w-[400px]"
          >
            <motion.img
              src={MobileImg}
              alt="Mobile App"
              animate={{ y: [0, -15, 0] }} // Continuous floating effect
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-full object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}