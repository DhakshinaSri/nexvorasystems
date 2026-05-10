import React, { useState } from "react";
import { motion } from "framer-motion";

const servicesData = [
  {
    title: "Web Development",
    desc1: "A website is often the first impression of your business. We build websites that are fast, responsive, and designed to perform well across all devices. Our focus is on creating websites that are not just visually appealing, but also easy to navigate and aligned with your business objectives.",
    desc2: "From basic business websites to complex web applications, we ensure that every project is built with attention to detail, security, and scalability.",
  },
  {
    title: "Website Designing",
    desc1: "Design plays a key role in how users interact with your business online. We create designs that are clean, modern, and user-friendly. Our goal is to make sure that your website reflects your brand while providing a smooth and engaging experience for visitors.",
    desc2: "We pay attention to layout, colors, typography, and usability so that your website communicates clearly and effectively.",
  },
  {
    title: "AI Solutions",
    desc1: "Artificial Intelligence can bring real value when applied in the right way. At Nexvora Systems, we focus on practical AI solutions that help businesses improve efficiency, reduce manual work, and make better decisions.",
    desc2: "Whether it’s automation, data analysis, or intelligent systems, we design solutions that are easy to integrate and genuinely useful in day-to-day operations.",
  },
  {
    title: "ERP Solutions",
    desc1: "Managing multiple business processes separately can be time-consuming and inefficient. Our ERP solutions bring everything together into one system, making it easier to manage operations such as inventory, finance, human resources, and more.",
    desc2: "We build ERP systems that are tailored to your business structure, helping you save time, reduce errors, and improve overall productivity.",
  },
  {
    title: "Product Development",
    desc1: "If you have an idea, we help you turn it into a working product. Our team supports you at every stage—from initial concept and planning to development and deployment.",
    desc2: "We focus on building products that are not only functional but also scalable and user-friendly. Our aim is to help you launch with confidence and grow your product over time.",
  },
];

export default function ServicesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Handlers for next/prev buttons
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % servicesData.length);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + servicesData.length) % servicesData.length);

  return (
    <section className="w-full bg-white py-24 overflow-hidden flex flex-col items-center">
      
      {/* Heading */}
      <div className="text-center mb-16 relative z-10 px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2f66c9]/30 bg-white mb-4 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-[#2f66c9] animate-pulse"></span>
          <span className="text-[14px] font-semibold text-[#2f66c9] uppercase tracking-wider">
            What We Do
          </span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-black font-bold text-[36px] sm:text-[45px] md:text-[55px] leading-tight"
        >
          Our <span className="text-[#2f66c9]">Services</span>
        </motion.h2>
      </div>

      {/* 3D Carousel Container */}
      <div 
        className="relative w-full max-w-7xl h-[550px] flex items-center justify-center perspective-[1200px]"
        style={{ perspective: "1200px" }} // Triggers the 3D rendering context
      >
        {servicesData.map((service, index) => {
          // Calculate the relative position of the card (-2, -1, 0, 1, 2)
          // This math creates the infinite looping effect visually
          let offset = (index - activeIndex) % servicesData.length;
          if (offset > 2) offset -= servicesData.length;
          if (offset < -2) offset += servicesData.length;

          // Hide cards that are mathematically out of bounds of the current view
          const isVisible = Math.abs(offset) <= 2;

          return (
            <motion.div
              key={index}
              onClick={() => setActiveIndex(index)}
              // The animate prop dynamically interpolates these values based on the offset
              animate={{
                x: `${offset * 75}%`,            // Spacing out horizontally
                scale: 1 - Math.abs(offset) * 0.15, // Scale down the further away it is
                zIndex: 10 - Math.abs(offset),   // Center card is always on top
                opacity: isVisible ? 1 - Math.abs(offset) * 0.4 : 0, // Fade out edges
                rotateY: offset * -25,           // The 3D inward tilt
              }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className={`absolute w-[90%] sm:w-[60%] md:w-[50%] lg:w-[450px] h-[450px] bg-white border border-gray-100 rounded-3xl p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.06)] flex flex-col justify-center cursor-pointer will-change-transform ${
                activeIndex === index ? "pointer-events-auto" : "pointer-events-none sm:pointer-events-auto"
              }`}
            >
              {/* Card Content */}
              <div className="flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-[24px] sm:text-[28px] font-bold text-black mb-6 border-b border-gray-100 pb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-[14px] sm:text-[15px] leading-relaxed mb-4 text-justify">
                    {service.desc1}
                  </p>
                  <p className="text-gray-600 text-[14px] sm:text-[15px] leading-relaxed text-justify hidden sm:block">
                    {service.desc2}
                  </p>
                </div>
                
                {/* Visual indicator of active state */}
                <motion.div 
                  animate={{ opacity: activeIndex === index ? 1 : 0 }}
                  className="mt-6 flex items-center text-[#2f66c9] font-medium text-sm gap-2"
                >
                  <span className="w-8 h-[2px] bg-[#2f66c9]"></span>
                  Nexvora Systems
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Carousel Controls */}
      <div className="flex items-center gap-6 mt-8 z-20">
        
        {/* Left Arrow */}
        <button 
          onClick={handlePrev}
          className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#2f66c9] hover:border-[#2f66c9] hover:text-white transition-all duration-300 text-black shadow-sm group"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>

        {/* Pagination Dots */}
        <div className="flex gap-3">
          {servicesData.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`transition-all duration-300 rounded-full h-2.5 ${
                activeIndex === index ? "w-8 bg-[#2f66c9]" : "w-2.5 bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Right Arrow */}
        <button 
          onClick={handleNext}
          className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#2f66c9] hover:border-[#2f66c9] hover:text-white transition-all duration-300 text-black shadow-sm group"
        >
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"></path>
          </svg>
        </button>

      </div>
    </section>
  );
}