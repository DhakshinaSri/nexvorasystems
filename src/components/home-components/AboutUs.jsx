import { motion } from "framer-motion";

export default function AboutUs() {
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
    <section className="w-full bg-[#2f66c9] py-20 px-5 sm:px-8 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-start">

        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-50px" }}
        >
          <h2 className="text-white font-bold leading-[1.05] text-[24px] sm:text-[30px] md:text-[36px] lg:text-[36px] xl:text-[45px]">
            {/* Wave effect applied word by word */}
            <motion.span variants={waveItemVariants} className="inline-block">About Us</motion.span>
          </h2>
        </motion.div>

        {/* Right Content */}
        <div className="flex items-center h-full">
          <motion.p 
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="text-white leading-[1.45] tracking-wide text-[14px] sm:text-[16px] md:text-[18px] lg:text-[18px] max-w-2xl"
          >
            Nexvora Systems is built by a team of professionals who enjoy solving problems through technology. 
            We come from different technical backgrounds, but share a common goal—to create solutions that are 
            useful in real business environments.
          </motion.p>
        </div>
      </div>
    </section>
  );
}