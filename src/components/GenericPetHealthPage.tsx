import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronRight, Stethoscope, Heart, Syringe, Activity } from 'lucide-react';

export interface GenericPetHealthPageProps {
  title: string;
  breadcrumb: string;
  children: React.ReactNode;
}

export default function GenericPetHealthPage({ title, breadcrumb, children }: GenericPetHealthPageProps) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const bgY1 = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const bgY2 = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  const bgY3 = useTransform(scrollYProgress, [0, 1], ["20%", "120%"]);
  const bgY4 = useTransform(scrollYProgress, [0, 1], ["-20%", "-120%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <div ref={containerRef} className="pt-32 pb-0 bg-white min-h-screen overflow-hidden relative">
      {/* Parallax Background Elements */}
      <motion.div 
        className="absolute top-40 left-10 text-primary/5 pointer-events-none z-0"
        style={{ y: bgY1, rotate }}
      >
        <Stethoscope size={200} />
      </motion.div>
      <motion.div 
        className="absolute top-1/4 right-10 text-secondary/5 pointer-events-none z-0"
        style={{ y: bgY2, rotate }}
      >
        <Heart size={150} />
      </motion.div>
      <motion.div 
        className="absolute top-1/2 left-20 text-primary/5 pointer-events-none z-0"
        style={{ y: bgY3, rotate }}
      >
        <Syringe size={180} />
      </motion.div>
      <motion.div 
        className="absolute bottom-1/4 right-20 text-secondary/5 pointer-events-none z-0"
        style={{ y: bgY4, rotate }}
      >
        <Activity size={220} />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-700 mb-6 uppercase tracking-tight">{title}</h1>
          <div className="flex flex-wrap items-center text-sm md:text-base text-gray-500 mb-8 font-medium">
            <a href="#" className="hover:text-secondary transition-colors">Home</a>
            <ChevronRight className="w-4 h-4 mx-2 flex-shrink-0" />
            <a href="#pet-health-library" className="hover:text-secondary transition-colors">Pet Health</a>
            <ChevronRight className="w-4 h-4 mx-2 flex-shrink-0" />
            <span className="text-gray-400">{breadcrumb}</span>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="mb-24">
          {children}
        </div>
      </div>

      {/* Ready to make an appointment section */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-primary py-20 relative overflow-hidden mt-12"
      >
        {/* Decorative background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rotate-45 opacity-100"></div>
        <div className="absolute bottom-0 right-10 translate-y-1/2 w-32 h-32 bg-white/5 rounded-full"></div>
        <div className="absolute top-10 left-10 w-16 h-16 bg-white/5 rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 uppercase tracking-wider">
            Ready to make an appointment?
          </h2>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.dispatchEvent(new CustomEvent('open-appointment-popup'))}
            className="inline-block border-2 border-white text-white px-10 py-4 font-bold rounded-full hover:bg-white hover:text-primary transition-all duration-300 uppercase tracking-widest text-sm shadow-lg hover:shadow-xl"
          >
            Book Now!
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
