import { motion } from "motion/react";
import { Bug, ShieldCheck, Syringe, Calendar, CheckCircle2 } from "lucide-react";
import { useContent } from "../context/ContentContext";

export default function LymeDisease() {
  const { getContent } = useContent();

  const badge = getContent('home', 'lyme_disease', 'badge', 'Tick Warning');
  const titleMain = getContent('home', 'lyme_disease', 'title_main', 'Protect Your Dog From Blacklegged Tick');
  const titleHighlight = getContent('home', 'lyme_disease', 'title_highlight', '(Lyme Disease)');
  const description = getContent('home', 'lyme_disease', 'description', 'Tick bites can cause Lyme disease which can seriously harm your dog. Protect your pet with the Lyme Disease Vaccine recommended by veterinarians.');
  const point1 = getContent('home', 'lyme_disease', 'point_1', 'Protection from Blacklegged Tick (Lyme Disease)');
  const point2 = getContent('home', 'lyme_disease', 'point_2', 'Vet Recommended Vaccine');
  const point3 = getContent('home', 'lyme_disease', 'point_3', 'Annual Protection for Dogs');
  const point4 = getContent('home', 'lyme_disease', 'point_4', 'Safe and Effective Treatment');
  const buttonText = getContent('home', 'lyme_disease', 'button_text', 'Book Vaccination Now');
  const imageUrl = getContent('home', 'lyme_disease', 'image_url', 'https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528826/dog-injection_rutzhr.png');
  const imageBadge = getContent('home', 'lyme_disease', 'image_badge', 'Vet Recommended Protection');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Text Side (Appears second on mobile, first on desktop) */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8 order-last lg:order-first"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-100 text-red-700 font-bold text-sm uppercase tracking-wider">
                <motion.div
                  animate={{ rotate: [0, -15, 15, -15, 15, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3 }}
                >
                  <Bug size={18} />
                </motion.div>
                {badge}
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
                {titleMain} <span className="text-secondary">{titleHighlight}</span>
              </h2>
            </motion.div>
            
            <motion.p variants={itemVariants} className="text-lg text-gray-600 leading-relaxed">
              {description}
            </motion.p>

            <motion.div variants={itemVariants} className="space-y-4 pt-2">
              {[
                { icon: <ShieldCheck size={24} />, text: point1 },
                { icon: <Syringe size={24} />, text: point2 },
                { icon: <Calendar size={24} />, text: point3 },
                { icon: <CheckCircle2 size={24} />, text: point4 },
              ].map((point, idx) => (
                <div key={idx} className="flex items-center gap-4 group">
                  <div className="p-3 bg-secondary/10 rounded-xl text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                    {point.icon}
                  </div>
                  <span className="text-gray-700 font-medium text-lg">{point.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="pt-6">
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-appointment-popup'))}
                className="px-8 py-4 bg-secondary text-white rounded-full font-bold shadow-lg shadow-secondary/30 hover:bg-secondary/90 transition-all hover:-translate-y-1 flex items-center gap-2"
              >
                {buttonText}
              </button>
            </motion.div>
          </motion.div>

          {/* Image Side (Appears first on mobile, second on desktop) */}
          <motion.div 
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="order-first lg:order-last relative rounded-3xl overflow-hidden shadow-2xl group"
          >
            <div className="aspect-[4/3] lg:aspect-square relative">
              <img
                src={imageUrl}
                alt="Dog outdoors in grass where ticks are found"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex items-end p-8">
                <div 
                  onClick={() => window.dispatchEvent(new CustomEvent('open-appointment-popup'))}
                  className="flex items-center gap-4 text-white cursor-pointer group/badge hover:scale-105 transition-transform"
                >
                  <div className="p-3 bg-secondary rounded-full shadow-lg group-hover/badge:bg-secondary/80 transition-colors">
                    <Syringe size={28} className="text-white" />
                  </div>
                  <p className="text-xl font-bold tracking-wide drop-shadow-md group-hover/badge:text-secondary transition-colors">{imageBadge}</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
