import React from "react";
import { motion } from "framer-motion";

const reasons = [
  {
    id: 1,
    title: "Practical & Easy to Use",
    desc: "We provide solutions that are practical and easy to use.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    )
  },
  {
    id: 2,
    title: "Honest Communication",
    desc: "We maintain clear and honest communication throughout the entire process.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    )
  },
  {
    id: 3,
    title: "Long-Term Value",
    desc: "We focus on long-term value, not just quick, temporary delivery.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    )
  },
  {
    id: 4,
    title: "Scalable Systems",
    desc: "We design systems that are flexible and can grow with your business.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6z" />
      </svg>
    )
  },
  {
    id: 5,
    title: "Quality & Reliability",
    desc: "We are committed to unwavering quality and reliability in every project.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
];

export default function WhyChooseUs() {
  // Variants for staggered container (Heading Wave)
  const waveContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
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

  // Variants for the right-side cards
  const cardVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: (custom) => ({
      opacity: 1,
      x: 0,
      transition: { 
        duration: 0.6, 
        ease: "easeOut", 
        delay: custom * 0.15 // Staggers based on index
      }
    })
  };

  return (
    <section className="w-full bg-white py-24 px-5 sm:px-8 md:px-12 lg:px-20 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
        
        {/* =========================================
            LEFT COLUMN (Sticky on Desktop)
        ========================================= */}
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2f66c9]/30 bg-[#f8f9fb] mb-6 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#2f66c9] animate-pulse"></span>
            <span className="text-[13px] sm:text-[14px] font-semibold text-[#2f66c9] uppercase tracking-wider">
              The Nexvora Advantage
            </span>
          </motion.div>

          <motion.h2
            variants={waveContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="text-black font-bold leading-[1.1] text-[36px] sm:text-[45px] md:text-[50px] xl:text-[55px] mb-6"
          >
            <motion.span variants={waveItemVariants} className="inline-block">Why</motion.span>{" "}
            <motion.span variants={waveItemVariants} className="inline-block">Choose</motion.span>
            <br />
            <span className="text-[#2f66c9]">
              <motion.span variants={waveItemVariants} className="inline-block">Nexvora</motion.span>{" "}
              <motion.span variants={waveItemVariants} className="inline-block">Systems</motion.span>
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-600 leading-[1.6] tracking-wide text-[16px] sm:text-[18px] max-w-md text-justify md:text-left"
          >
            Choosing the right technology partner can make a big difference. At Nexvora Systems, we focus on building trust through our work by ensuring every solution is tailored to your success.
          </motion.p>
          
        </div>

        {/* =========================================
            RIGHT COLUMN (Scrolling Cards list)
        ========================================= */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.id}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="group bg-[#f8f9fb] border border-gray-100 rounded-[1.5rem] p-6 sm:p-8 flex items-start gap-5 hover:bg-white hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:border-[#2f66c9]/20 transition-all duration-300 relative overflow-hidden"
            >
              {/* Decorative side accent that appears on hover */}
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2f66c9] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center rounded-l-[1.5rem]"></div>

              {/* Icon Container */}
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#2f66c9] group-hover:scale-110 group-hover:bg-[#2f66c9] group-hover:text-white transition-all duration-300 shadow-sm">
                {reason.icon}
              </div>

              {/* Text Content */}
              <div className="flex flex-col">
                <h3 className="text-black font-bold text-[18px] sm:text-[20px] mb-2 group-hover:text-[#2f66c9] transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="text-gray-600 text-[14px] sm:text-[15px] leading-relaxed">
                  {reason.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}