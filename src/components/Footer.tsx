import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, AlertTriangle } from "lucide-react";
import { useContent } from "../context/ContentContext";

export default function Footer() {
  const { getContent } = useContent();

  // Deployment trigger: Fisher Mills Animal Hospital - Netlify Build
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
  };

  const emergencyText = getContent('global', 'footer', 'emergency_text', 'In the event of an emergency during our normal office hours please call us & proceed directly to our practice. For after hour emergencies, we advise that you contact:');
  const emergencyClinic = getContent('global', 'footer', 'emergency_clinic', 'Emergency Vet Clinic of Waterloo region');
  const emergencyPhone = getContent('global', 'footer', 'emergency_phone', '519 650 1617');
  const address = getContent('global', 'footer', 'address', '165 Fisher Mills Rd,\nCambridge, ON N3C 1E1');
  const phone = getContent('global', 'footer', 'phone', '(519) 260-2900');
  const email = getContent('global', 'footer', 'email', 'fishermillsah@gmail.com');
  const hoursWeekday = getContent('global', 'footer', 'hours_weekday', '9:00 AM – 6:00 PM');
  const hoursSaturday = getContent('global', 'footer', 'hours_saturday', '9:00 AM – 3:00 PM');
  const hoursSunday = getContent('global', 'footer', 'hours_sunday', '10:00 AM – 3:00 PM');

  return (
    <footer className="bg-gray-900 text-white py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12"
        >
          
          {/* Brand & Emergency */}
          <motion.div variants={itemVariants} className="space-y-6 lg:col-span-2">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <span className="text-secondary">Fisher Mills</span>
              <span className="text-gray-400 text-sm uppercase tracking-wider">Animal Hospital</span>
            </h2>
            <div className="bg-red-900/30 border border-red-500/30 p-4 rounded-xl mt-6">
              <h3 className="text-red-400 font-bold flex items-center gap-2 mb-2">
                <AlertTriangle size={18} /> Emergency Info
              </h3>
              <p className="text-sm text-gray-300 mb-3">
                {emergencyText}
              </p>
              <p className="font-bold text-white">{emergencyClinic}</p>
              <p className="text-secondary font-bold text-lg mt-1">{emergencyPhone}</p>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-wider text-gray-300">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#new-clients" className="hover:text-secondary transition-colors">New Clients</a></li>
              <li><a href="#about" className="hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#team" className="hover:text-secondary transition-colors">Team</a></li>
              <li><a href="#hospital-policy" className="hover:text-secondary transition-colors">Hospital Policy</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors">Services</a></li>
              <li><a href="#pet-health-library" className="hover:text-secondary transition-colors">Pet Health Library</a></li>
              <li><a href="#how-to-videos" className="hover:text-secondary transition-colors">How-To Videos</a></li>
              <li><a href="#pet-health-checker" className="hover:text-secondary transition-colors">Pet Health Checker</a></li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-wider text-gray-300">Contact Us</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="text-secondary shrink-0" size={20} />
                <span className="whitespace-pre-line">{address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-secondary shrink-0" size={20} />
                <span>{phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-secondary shrink-0" size={20} />
                <span>{email}</span>
              </li>
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-wider text-gray-300">Hours</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex justify-between border-b border-gray-800 pb-2">
                <span className="font-medium text-white">Mon-Fri</span>
                <span>{hoursWeekday}</span>
              </li>
              <li className="flex justify-between border-b border-gray-800 pb-2">
                <span className="font-medium text-white">Saturday</span>
                <span>{hoursSaturday}</span>
              </li>
              <li className="flex justify-between pb-2">
                <span className="font-medium text-white">Sunday</span>
                <span>{hoursSunday}</span>
              </li>
            </ul>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-wider text-gray-300">Location</h3>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Fisher+Mills+Animal+Hospital+165+Fisher+Mills+Rd+Cambridge+ON+N3C+1E1" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block w-full h-48 bg-gray-800 rounded-2xl overflow-hidden relative group cursor-pointer"
            >
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80" 
                alt="Map" 
                className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="p-3 bg-secondary rounded-full shadow-lg animate-bounce">
                  <MapPin size={24} className="text-white" />
                </div>
              </div>
              <div className="absolute bottom-1 right-1 bg-white/80 text-black text-[10px] px-2 py-0.5 rounded">
                Leaflet | © OpenStreetMap contributors
              </div>
            </a>
          </motion.div>

        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm"
        >
          <p>&copy; 2026 Fisher Mills Animal Hospital. All rights reserved.</p>
          <p>Powered by LifeLearn Veterinary Websites</p>
        </motion.div>
      </div>
      
      {/* Chatbot Placeholder */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-6 right-6 z-50"
      >
        <a 
          href="#pet-health-checker" 
          className="bg-secondary text-white px-6 py-3 rounded-full font-bold shadow-2xl hover:bg-secondary/90 transition-all flex items-center gap-2 border-2 border-white hover:scale-105"
        >
          <span className="w-8 h-8 bg-white text-secondary rounded-full flex items-center justify-center font-black text-xl">E</span>
          Ask Eddie
        </a>
      </motion.div>
    </footer>
  );
}
