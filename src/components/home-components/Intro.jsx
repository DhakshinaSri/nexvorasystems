import { motion } from "framer-motion";

export default function Intro() {
  // Variants for the overall grid to stagger the bento boxes
  const gridContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  // Variants for each bento box sliding up
  const boxVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  // Variants for staggered container (Heading Wave)
  const waveContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.4, // Waits for the box to appear first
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

  return (
    <section className="w-full bg-white py-20 px-5 sm:px-8 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Bento Grid Container */}
        <motion.div
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(0,_auto)]"
        >
          
          {/* Box 1: Large Heading Card (Spans 2 columns on desktop) */}
          <motion.div
            variants={boxVariants}
            className="md:col-span-2 bg-[#2f66c920] border border-gray-100 rounded-[2rem] p-8 sm:p-12 flex flex-col justify-center hover:shadow-lg transition-shadow duration-300"
          >
            <motion.h2
              variants={waveContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-black font-bold leading-[1.1] text-[28px] sm:text-[34px] md:text-[40px] xl:text-[48px]"
            >
              <motion.span variants={waveItemVariants} className="inline-block">Building</motion.span>{" "}
              <motion.span variants={waveItemVariants} className="inline-block">Reliable</motion.span>
              <br />
              <span className="text-[#2f66c9]">
                <motion.span variants={waveItemVariants} className="inline-block">Digital</motion.span>{" "}
                <motion.span variants={waveItemVariants} className="inline-block">Partnerships</motion.span>
              </span>
            </motion.h2>
          </motion.div>

          {/* Box 2: Mission & Services Accent Card (Spans 2 rows on large screens) */}
          <motion.div
            variants={boxVariants}
            className="md:col-span-1 lg:row-span-2 bg-[#e6e6e61f] border border-[#2f66c9]/10 rounded-[2rem] p-8 sm:p-10 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
          >
            <div>
              <p className="text-black leading-[1.6] tracking-wide text-[14px] sm:text-[16px] md:text-[17px] text-justify">
                <strong className="font-semibold text-[#2f66c9]">Nexvora Systems</strong> is a technology company dedicated to helping businesses grow through
                reliable and well-designed digital solutions. We don’t
                believe in overcomplicating things-our focus is on delivering solutions that
                are clear, effective, and easy to maintain.
              </p>
            </div>
            
            {/* Bento-style Pill Tags for Services */}
            <div className="mt-8 flex flex-wrap gap-2">
              {["Web Development", "AI Integration", "ERP Systems", "Products"].map((service, index) => (
                <span 
                  key={index} 
                  className="text-xs sm:text-sm bg-white text-[#2f66c9] px-4 py-2 rounded-full border border-[#2f66c9]/20 font-medium shadow-sm"
                >
                  {service}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Box 3: Target Audience Card (Spans 2 columns on desktop) */}
          <motion.div
            variants={boxVariants}
            className="md:col-span-1 lg:col-span-2 bg-[#2f66c9] border border-gray-100 rounded-[2rem] p-8 sm:p-10 flex items-center hover:shadow-lg transition-shadow duration-300"
          >
            <p className="text-white leading-[1.6] tracking-wide text-[14px] sm:text-[16px] md:text-[17px] text-justify md:text-left">
              We work with startups, small businesses, and growing organizations who are looking
              for a dependable technology partner. From the first discussion to final
              delivery, we stay committed to quality, transparency, and long-term support.
            </p>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}