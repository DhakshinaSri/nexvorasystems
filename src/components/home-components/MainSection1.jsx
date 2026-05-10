import { motion } from "framer-motion";

export default function MainSection1() {
  // Variants for staggered container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12, // Controls the speed of the wave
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

  // Variants for the right-side text paragraph
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.4 } },
  };

  return (
    <section className="w-full bg-[#ADD4EC10] py-20 px-5 sm:px-8 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-start">

        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-50px" }}
        >
          <h2 className="text-black font-bold leading-[1.05] text-[24px] sm:text-[30px] md:text-[36px] lg:text-[36px] xl:text-[45px]">
            {/* Wave effect applied word by word */}
            <motion.span variants={waveItemVariants} className="inline-block">Empowering</motion.span>{" "}
            <motion.span variants={waveItemVariants} className="inline-block">Businesses</motion.span>
            <br />
            <motion.span variants={waveItemVariants} className="inline-block">Through</motion.span>{" "}
            <span className="text-[#2f66c9]">
              <motion.span variants={waveItemVariants} className="inline-block">Smart</motion.span>{" "}
              <motion.span variants={waveItemVariants} className="inline-block">Digital</motion.span>
              <br />
              <motion.span variants={waveItemVariants} className="inline-block">Solutions</motion.span>
            </span>
          </h2>
        </motion.div>

        {/* Right Content */}
        <div className="flex items-center h-full">
          <motion.p 
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="text-black leading-[1.45] tracking-wide text-[14px] sm:text-[16px] md:text-[18px] lg:text-[18px] max-w-2xl"
          >
            In today’s fast-changing digital world, businesses need more than
            just technology—they need solutions that actually work in real
            situations. At Nexvora Systems, we focus on building systems that
            are not only functional but also meaningful and easy to use.
          </motion.p>
        </div>
      </div>
    </section>
  );
}