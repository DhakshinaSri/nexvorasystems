import { motion } from "framer-motion";
// Ensure you have a relevant dark texture background in your assets
import BackgroundTexture from "@/assets/approach1.jpg"; 

export default function VisionMissionSection() {
  return (
    <section className="relative w-full min-h-[80vh] lg:min-h-screen flex items-center justify-center bg-[#0a0f16] overflow-hidden py-24">
      
      {/* Background Image & Dark Overlays */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity"
        style={{ backgroundImage: `url(${BackgroundTexture})` }} 
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#05080e]/80 via-transparent to-[#05080e]/90" />
      
      {/* Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-20 flex flex-col gap-32 lg:gap-40">
        
        {/* =======================
            MISSION BLOCK 
        ======================= */}
        <div className="flex w-full lg:w-3/4">
          <div className="flex flex-col sm:flex-row items-end sm:items-start gap-6 w-full">
            
            {/* Text Side (Aligned Right) */}
            <div className="flex flex-col items-end text-right w-full sm:w-1/2 lg:w-2/3 shrink-0">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-white font-medium tracking-wide text-[45px] sm:text-[60px] md:text-[75px] leading-none mb-4"
              >
                MISSION
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-gray-200 text-sm md:text-base lg:text-lg leading-relaxed max-w-[420px] font-light"
              >
                To simplify complex technology and provide solutions that help 
                businesses operate more efficiently and grow with confidence.
              </motion.p>
            </div>

            {/* Graphic Element Side (Orange Dot & Angled Line) */}
            <div className="hidden sm:block relative w-full h-full mt-[1.2rem] md:mt-[1.8rem]">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 100, delay: 0.4 }}
                className="absolute left-0 top-0 w-5 h-5 bg-[#4a7fdb] rounded-full z-10"
              />
              <motion.svg 
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.6 }}
                className="absolute left-[10px] top-[10px] w-full h-[150px] overflow-visible"
                preserveAspectRatio="none"
              >
                {/* Horizontal line extending right, then angling down */}
                <path 
                  d="M 0 0 L 120 0 L 220 80 L 400 80" 
                  fill="transparent" 
                  stroke="#4a7fdb" 
                  strokeWidth="2" 
                  vectorEffect="non-scaling-stroke" 
                />
              </motion.svg>
            </div>
          </div>
        </div>

        {/* =======================
            VISION BLOCK 
        ======================= */}
        <div className="flex w-full lg:w-3/4 self-end justify-end">
          <div className="flex flex-col sm:flex-row items-end sm:items-start gap-6 w-full justify-end">
            
            {/* Text Side (Aligned Right) */}
            <div className="flex flex-col items-end text-right w-full sm:w-1/2 lg:w-2/3 shrink-0">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-white font-medium tracking-wide text-[45px] sm:text-[60px] md:text-[75px] leading-none mb-4"
              >
                VISION
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-gray-200 text-sm md:text-base lg:text-lg leading-relaxed max-w-[420px] font-light"
              >
                To be recognized as a trusted technology partner that businesses 
                rely on for consistent, high-quality digital solutions.
              </motion.p>
            </div>

            {/* Graphic Element Side (Orange Dot & Straight Line) */}
            <div className="hidden sm:block relative w-1/3 mt-[1.2rem] md:mt-[1.8rem]">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 100, delay: 0.4 }}
                className="absolute left-0 top-0 w-5 h-5 bg-[#4a7fdb] rounded-full z-10"
              />
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                whileInView={{ width: "100%", opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
                className="absolute left-[10px] top-[9px] h-[2px] bg-[#4a7fdb]"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}