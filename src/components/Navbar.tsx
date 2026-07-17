import { motion, useScroll, useTransform } from "motion/react";
import { Menu, X, PhoneCall, Facebook, Instagram, Search, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar({ alwaysSolid = false }: { alwaysSolid?: boolean }) {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const navBg = useTransform(
    scrollY,
    [0, 50],
    [alwaysSolid ? "rgba(53, 32, 117, 0.95)" : "rgba(53, 32, 117, 0)", "rgba(53, 32, 117, 0.95)"]
  );

  const navShadow = useTransform(
    scrollY,
    [0, 50],
    [alwaysSolid ? "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)" : "none", "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"]
  );

  const navPadding = useTransform(
    scrollY,
    [0, 50],
    ["1.5rem", "1rem"]
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    },
  };

  return (
    <motion.nav
      style={{
        backgroundColor: navBg,
        boxShadow: navShadow,
        paddingTop: navPadding,
        paddingBottom: navPadding,
      }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => window.location.hash = ''}
        >
          <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center shadow-lg">
            <img 
                src="https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528701/animal-logo_rom3jr.jpg" 
                alt="Fisher Mills Animal Hospital" 
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-white leading-none tracking-tight">Fisher Mills</span>
            <span className="text-xs font-medium text-white/80 uppercase tracking-widest">Animal Hospital</span>
          </div>
        </motion.div>

        {/* Desktop Links */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="hidden md:flex items-center space-x-6"
        >
          <motion.a variants={itemVariants} href="#new-clients" className="text-white/90 hover:text-white font-medium transition-colors text-sm">New Clients</motion.a>
          <motion.div variants={itemVariants} className="relative group py-2">
            <a href="#" className="text-white/90 hover:text-white font-medium transition-colors text-sm flex items-center gap-1">
              About Us
              <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <div className="absolute top-full left-0 mt-0 w-48 bg-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-left scale-95 group-hover:scale-100 overflow-hidden border border-gray-100">
              <a href="#team" className="block px-4 py-3 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors">Team</a>
              <a href="#hospital-policy" className="block px-4 py-3 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors">Hospital Policy</a>
            </div>
          </motion.div>
          <motion.div variants={itemVariants} className="relative group py-2">
            <a href="#" className="text-white/90 hover:text-white font-medium transition-colors text-sm flex items-center gap-1">
              Services
              <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <div className="absolute top-full left-0 mt-0 w-72 bg-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-left scale-95 group-hover:scale-100 border border-gray-100 py-2">
              <a href="#medical-services" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Medical Services</a>
              <a href="#spay-and-neuter" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Spay and Neuter</a>
              <a href="#soft-tissue-surgery" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Soft Tissue Surgery</a>
              <a href="#skin-problems" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Skin Problems</a>
              <a href="#wellness-vaccination" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Wellness and Vaccination Programs</a>
              <a href="#deworming" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Deworming</a>
              <a href="#flea-and-tick-prevention" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Flea and Tick Prevention</a>
              <a href="#grooming" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Grooming</a>
              <a href="#nutritional-counseling" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Nutritional Counseling</a>
              
              <div className="relative group/sub">
                <a href="#general-veterinary-services" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase flex justify-between items-center">
                  General Veterinary Services
                  <ChevronRight size={16} />
                </a>
                <div className="absolute top-0 left-full ml-0 w-72 bg-white rounded-xl shadow-xl opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-300 transform origin-top-left scale-95 group-hover/sub:scale-100 border border-gray-100 py-2">
                  <a href="#anesthesia-and-patient-monitoring" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Anesthesia and Patient Monitoring</a>
                  <a href="#emergency-care" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Emergency and/or Extended Care</a>
                  <a href="#health-screening-tests" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Health Screening Tests</a>
                  <a href="#preventive-services" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Preventive Services</a>
                  <a href="#surgical-services" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Surgical Services</a>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div variants={itemVariants} className="relative group py-2">
            <a href="#" className="text-white/90 hover:text-white font-medium transition-colors text-sm flex items-center gap-1">
              Pet Health
              <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <div className="absolute top-full left-0 mt-0 w-64 bg-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-left scale-95 group-hover:scale-100 border border-gray-100 py-2">
              <a href="#pet-health-library" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Pet Health Library</a>
              <a href="#how-to-videos" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">How-To Videos</a>
              <a href="#pet-health-checker" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors uppercase">Pet Health Checker</a>
            </div>
          </motion.div>
        </motion.div>

        {/* CTA Button & Socials */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
          className="hidden md:flex items-center gap-4"
        >
          <div className="flex items-center gap-3 text-white/80 mr-2">
            <a href="#" className="hover:text-white transition-colors"><Facebook size={18} /></a>
            <a href="#" className="hover:text-white transition-colors"><Instagram size={18} /></a>
            <button className="hover:text-white transition-colors"><Search size={18} /></button>
          </div>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-appointment-popup'))}
            className="flex items-center gap-2 px-6 py-2.5 bg-secondary text-white rounded-full font-bold shadow-lg shadow-secondary/30 hover:bg-secondary/90 transition-all hover:-translate-y-0.5 text-sm"
          >
            <PhoneCall size={18} />
            <span>Make an Appointment</span>
          </button>
        </motion.div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 bg-primary border-t border-white/10 shadow-2xl"
        >
          <div className="flex flex-col px-6 py-4 space-y-4">
            <a href="#new-clients" onClick={() => setIsMobileMenuOpen(false)} className="text-white/90 hover:text-white font-medium py-2 border-b border-white/10">New Clients</a>
            <div className="flex flex-col border-b border-white/10 pb-2">
              <span className="text-white/90 font-medium py-2">About Us</span>
              <a href="#team" onClick={() => setIsMobileMenuOpen(false)} className="text-white/70 hover:text-white font-medium py-2 pl-4 border-l-2 border-white/20 ml-2">Team</a>
              <a href="#hospital-policy" onClick={() => setIsMobileMenuOpen(false)} className="text-white/70 hover:text-white font-medium py-2 pl-4 border-l-2 border-white/20 ml-2">Hospital Policy</a>
            </div>
            <div className="flex flex-col border-b border-white/10 pb-2">
              <span className="text-white/90 font-medium py-2">Services</span>
              <a href="#medical-services" onClick={() => setIsMobileMenuOpen(false)} className="text-white/70 hover:text-white font-medium py-2 pl-4 border-l-2 border-white/20 ml-2 uppercase text-xs">Medical Services</a>
              <a href="#spay-and-neuter" onClick={() => setIsMobileMenuOpen(false)} className="text-white/70 hover:text-white font-medium py-2 pl-4 border-l-2 border-white/20 ml-2 uppercase text-xs">Spay and Neuter</a>
              <a href="#soft-tissue-surgery" onClick={() => setIsMobileMenuOpen(false)} className="text-white/70 hover:text-white font-medium py-2 pl-4 border-l-2 border-white/20 ml-2 uppercase text-xs">Soft Tissue Surgery</a>
              <a href="#skin-problems" onClick={() => setIsMobileMenuOpen(false)} className="text-white/70 hover:text-white font-medium py-2 pl-4 border-l-2 border-white/20 ml-2 uppercase text-xs">Skin Problems</a>
              <a href="#wellness-vaccination" onClick={() => setIsMobileMenuOpen(false)} className="text-white/70 hover:text-white font-medium py-2 pl-4 border-l-2 border-white/20 ml-2 uppercase text-xs">Wellness and Vaccination Programs</a>
              <a href="#deworming" onClick={() => setIsMobileMenuOpen(false)} className="text-white/70 hover:text-white font-medium py-2 pl-4 border-l-2 border-white/20 ml-2 uppercase text-xs">Deworming</a>
              <a href="#flea-and-tick-prevention" onClick={() => setIsMobileMenuOpen(false)} className="text-white/70 hover:text-white font-medium py-2 pl-4 border-l-2 border-white/20 ml-2 uppercase text-xs">Flea and Tick Prevention</a>
              <a href="#grooming" onClick={() => setIsMobileMenuOpen(false)} className="text-white/70 hover:text-white font-medium py-2 pl-4 border-l-2 border-white/20 ml-2 uppercase text-xs">Grooming</a>
              <a href="#nutritional-counseling" onClick={() => setIsMobileMenuOpen(false)} className="text-white/70 hover:text-white font-medium py-2 pl-4 border-l-2 border-white/20 ml-2 uppercase text-xs">Nutritional Counseling</a>
              <span className="text-white/70 font-medium py-2 pl-4 border-l-2 border-white/20 ml-2 uppercase text-xs">General Veterinary Services</span>
              <a href="#anesthesia-and-patient-monitoring" onClick={() => setIsMobileMenuOpen(false)} className="text-white/50 hover:text-white font-medium py-2 pl-8 border-l-2 border-white/10 ml-2 uppercase text-xs">Anesthesia and Patient Monitoring</a>
              <a href="#emergency-care" onClick={() => setIsMobileMenuOpen(false)} className="text-white/50 hover:text-white font-medium py-2 pl-8 border-l-2 border-white/10 ml-2 uppercase text-xs">Emergency and/or Extended Care</a>
              <a href="#health-screening-tests" onClick={() => setIsMobileMenuOpen(false)} className="text-white/50 hover:text-white font-medium py-2 pl-8 border-l-2 border-white/10 ml-2 uppercase text-xs">Health Screening Tests</a>
              <a href="#preventive-services" onClick={() => setIsMobileMenuOpen(false)} className="text-white/50 hover:text-white font-medium py-2 pl-8 border-l-2 border-white/10 ml-2 uppercase text-xs">Preventive Services</a>
              <a href="#surgical-services" onClick={() => setIsMobileMenuOpen(false)} className="text-white/50 hover:text-white font-medium py-2 pl-8 border-l-2 border-white/10 ml-2 uppercase text-xs">Surgical Services</a>
            </div>
            <div className="flex flex-col border-b border-white/10 pb-2">
              <span className="text-white/90 font-medium py-2">Pet Health</span>
              <a href="#pet-health-library" onClick={() => setIsMobileMenuOpen(false)} className="text-white/70 hover:text-white font-medium py-2 pl-4 border-l-2 border-white/20 ml-2 uppercase text-xs">Pet Health Library</a>
              <a href="#how-to-videos" onClick={() => setIsMobileMenuOpen(false)} className="text-white/70 hover:text-white font-medium py-2 pl-4 border-l-2 border-white/20 ml-2 uppercase text-xs">How-To Videos</a>
              <a href="#pet-health-checker" onClick={() => setIsMobileMenuOpen(false)} className="text-white/70 hover:text-white font-medium py-2 pl-4 border-l-2 border-white/20 ml-2 uppercase text-xs">Pet Health Checker</a>
            </div>
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                window.dispatchEvent(new CustomEvent('open-appointment-popup'));
              }}
              className="flex items-center justify-center gap-2 w-full mt-4 px-6 py-3 bg-secondary text-white rounded-full font-bold shadow-lg shadow-secondary/30"
            >
              <PhoneCall size={18} />
              <span>Make an Appointment</span>
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
