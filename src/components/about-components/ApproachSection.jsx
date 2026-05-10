import { motion } from "framer-motion";
// Ensure you have these placeholder images (or your own) in your assets folder
import ApproachImg1 from "@/assets/approach1.jpg"; 
import ApproachImg2 from "@/assets/approach2.jpg"; 

export default function ApproachSection() {
  // Variants for the overall bento grid to stagger the boxes
  const gridContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  // Variants for the Heading Wave
  const waveContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3,
      },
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
    <section className="w-full bg-white py-20 px-5 sm:px-8 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Bento Grid Container - 3 Columns */}
        <motion.div
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr"
        >
          
          {/* Box 1: Main Intro (Spans 2 columns on large screens) */}
          <motion.div
            variants={boxVariants}
            className="md:col-span-2 bg-[#f8f9fb] border border-gray-100 rounded-[2rem] p-8 sm:p-12 flex flex-col justify-center hover:shadow-xl transition-shadow duration-300"
          >
            <motion.h2
              variants={waveContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-black font-bold leading-[1.1] text-[32px] sm:text-[40px] md:text-[48px] mb-6"
            >
              <motion.span variants={waveItemVariants} className="inline-block">Our</motion.span>{" "}
              <span className="text-[#2f66c9]">
                <motion.span variants={waveItemVariants} className="inline-block">Approach</motion.span>
              </span>
            </motion.h2>
            
            <p className="text-black leading-[1.6] tracking-wide text-[15px] sm:text-[17px] md:text-[18px]">
              Our approach is straightforward and practical. We start by listening carefully to your 
              needs and understanding how your business operates. Instead of jumping directly into 
              development, we spend time planning the right solution.
            </p>
          </motion.div>

          {/* Box 2: Image 1 */}
          <motion.div
            variants={boxVariants}
            className="md:col-span-1 bg-gray-100 rounded-[2rem] overflow-hidden relative min-h-[250px] group hover:shadow-xl transition-shadow duration-300"
          >
            <img 
              src={ApproachImg1} 
              alt="Planning and Strategy" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>

          {/* Box 3: Communication Accent Box (Blue Background) */}
          <motion.div
            variants={boxVariants}
            className="md:col-span-1 bg-[#2f66c9] text-white rounded-[2rem] p-8 sm:p-10 flex flex-col justify-center hover:shadow-xl transition-shadow duration-300"
          >
            <h3 className="font-bold text-[20px] sm:text-[22px] mb-4 flex items-center gap-2">
              {/* Simple subtle dot indicator */}
              <span className="w-2 h-2 rounded-full bg-white opacity-80"></span>
              Clear Communication
            </h3>
            <p className="leading-[1.6] tracking-wide text-[14px] sm:text-[15px] text-white/90">
              We believe that clear communication is the foundation of a successful project.
              Throughout the process, we keep you informed, involved, and confident about the progress.
            </p>
          </motion.div>

          {/* Box 4: Image 2 */}
          <motion.div
            variants={boxVariants}
            className="md:col-span-1 bg-gray-100 rounded-[2rem] overflow-hidden relative min-h-[250px] group hover:shadow-xl transition-shadow duration-300"
          >
            <img 
              src={ApproachImg2} 
              alt="Development Process" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>

          {/* Box 5: Long-Term Value */}
          <motion.div
            variants={boxVariants}
            className="md:col-span-1 md:col-start-2 lg:col-start-3 bg-[#f8f9fb] border border-gray-100 rounded-[2rem] p-8 sm:p-10 flex flex-col justify-center hover:shadow-xl transition-shadow duration-300"
          >
            <h3 className="font-bold text-black text-[20px] sm:text-[22px] mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#2f66c9]"></span>
              Long-Term Value
            </h3>
            <p className="text-black leading-[1.6] tracking-wide text-[14px] sm:text-[15px]">
              We believe that clear communication is the foundation of a successful project. Throughout 
              the process, we keep you informed, involved, and confident about the progress. Our goal 
              is to deliver solutions that not only meet your expectations but also add long-term value.
            </p>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}