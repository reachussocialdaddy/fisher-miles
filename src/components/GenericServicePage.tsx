import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronRight, Stethoscope, Heart, Syringe, Activity } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export interface ServiceSection {
  image?: string;
  title?: string;
  content: React.ReactNode;
}

export interface GenericServicePageProps {
  title: string;
  breadcrumb: string;
  intro?: React.ReactNode;
  sections: ServiceSection[];
  pageSlug?: string; // Add pageSlug to identify the page for dynamic content
}

function AnimatedServiceSection({ section, index, pageSlug }: { section: ServiceSection, index: number, pageSlug?: string, key?: React.Key }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const { getContent } = useContent();

  // Parallax effect for the image, text, and background number
  const imageY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const numberY = useTransform(scrollYProgress, [0, 1], ["-30%", "30%"]);
  
  // Alternate layout for every other section
  const isEven = index % 2 === 0;

  const dynamicTitle = pageSlug ? getContent(pageSlug, `section_${index}`, 'title') : null;
  const displayTitle = dynamicTitle || section.title;

  const dynamicImage = pageSlug ? getContent(pageSlug, `section_${index}`, 'image') : null;
  const displayImage = dynamicImage || section.image;

  const dynamicContent = pageSlug ? getContent(pageSlug, `section_${index}`, 'content') : null;

  return (
    <div ref={ref} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-16 items-center relative`}>
      {/* Big Parallax Number */}
      <motion.div 
        style={{ y: numberY }}
        className={`absolute top-10 ${isEven ? 'right-0 lg:-right-10' : 'left-0 lg:-left-10'} text-[12rem] lg:text-[18rem] font-black text-gray-100/60 -z-10 leading-none select-none pointer-events-none`}
      >
        {String(index + 1).padStart(2, '0')}
      </motion.div>

      {displayImage && (
        <motion.div 
          initial={{ opacity: 0, x: isEven ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full lg:w-1/2 overflow-hidden rounded-3xl shadow-2xl aspect-[4/3] relative group"
        >
          <motion.img 
            src={displayImage} 
            alt={displayTitle || 'Service Image'} 
            style={{ y: imageY, scale: 1.2 }}
            className="absolute inset-0 w-full h-full object-cover origin-center transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </motion.div>
      )}
      <motion.div 
        style={{ y: textY }}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className={`w-full ${displayImage ? 'lg:w-1/2' : ''} space-y-6 relative bg-white/80 backdrop-blur-sm p-6 lg:p-8 rounded-3xl border border-gray-50 shadow-sm`}
      >
        {/* Point indicator */}
        <div className="flex items-center gap-4 mb-2">
          <span className="flex items-center justify-center w-12 h-12 rounded-full bg-secondary/10 text-secondary font-bold text-xl shadow-inner">
            {index + 1}
          </span>
          <div className="h-px bg-secondary/30 flex-grow"></div>
        </div>

        {displayTitle && (
          <h2 className="text-3xl md:text-4xl font-bold text-primary uppercase tracking-tight relative inline-block">
            {displayTitle}
          </h2>
        )}
        <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed pt-2">
          {dynamicContent ? (
             <div dangerouslySetInnerHTML={{ __html: dynamicContent }} />
          ) : (
             section.content
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function GenericServicePage({ title, breadcrumb, intro, sections, pageSlug }: GenericServicePageProps) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  const { getContent } = useContent();

  const bgY1 = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const bgY2 = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  const bgY3 = useTransform(scrollYProgress, [0, 1], ["20%", "120%"]);
  const bgY4 = useTransform(scrollYProgress, [0, 1], ["-20%", "-120%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  const dynamicTitle = pageSlug ? getContent(pageSlug, 'header', 'title') : null;
  const displayTitle = dynamicTitle || title;

  const dynamicBreadcrumb = pageSlug ? getContent(pageSlug, 'header', 'breadcrumb') : null;
  const displayBreadcrumb = dynamicBreadcrumb || breadcrumb;

  const dynamicIntro = pageSlug ? getContent(pageSlug, 'header', 'intro') : null;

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
          className="mb-16 md:mb-24"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6 uppercase tracking-tight">{displayTitle}</h1>
          <div className="flex flex-wrap items-center text-sm md:text-base text-gray-500 mb-8 font-medium">
            <a href="#" className="hover:text-secondary transition-colors">Home</a>
            <ChevronRight className="w-4 h-4 mx-2 flex-shrink-0" />
            <a href="#services" className="hover:text-secondary transition-colors">All Services</a>
            <ChevronRight className="w-4 h-4 mx-2 flex-shrink-0" />
            <span className="text-secondary">{displayBreadcrumb}</span>
          </div>

          {(dynamicIntro || intro) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="prose prose-lg max-w-4xl text-gray-600 mb-12 border-l-4 border-secondary pl-6 italic"
            >
              {dynamicIntro ? (
                <div dangerouslySetInnerHTML={{ __html: dynamicIntro }} />
              ) : (
                intro
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Sections */}
        <div className="space-y-24 md:space-y-32 mb-24">
          {sections.map((section, index) => (
            <AnimatedServiceSection key={index} section={section} index={index} pageSlug={pageSlug} />
          ))}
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
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-secondary rotate-45 opacity-80"></div>
        <div className="absolute bottom-0 right-10 translate-y-1/2 w-32 h-32 bg-white/5 rounded-full"></div>
        <div className="absolute top-10 left-10 w-16 h-16 bg-white/5 rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 uppercase tracking-wider">
            {getContent(pageSlug || 'generic-service', 'cta', 'title', 'Ready to make an appointment?')}
          </h2>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.dispatchEvent(new CustomEvent('open-appointment-popup'))}
            className="inline-block border-2 border-white text-white px-10 py-4 font-bold rounded-full hover:bg-white hover:text-primary transition-all duration-300 uppercase tracking-widest text-sm shadow-lg hover:shadow-xl"
          >
            {getContent(pageSlug || 'generic-service', 'cta', 'button_text', 'Book Now!')}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
