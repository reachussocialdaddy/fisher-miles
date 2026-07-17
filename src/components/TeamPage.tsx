import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Quote } from "lucide-react";
import { useContent } from "../context/ContentContext";

export default function TeamPage() {
  const { getContent } = useContent();

  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroY = useTransform(heroScroll, [0, 1], ["0%", "50%"]);

  const headerTitle = getContent('team', 'header', 'title', 'Meet Our Team');
  const headerSubtitle = getContent('team', 'header', 'subtitle', 'Our caring and compassionate veterinary team is dedicated to providing exceptional care for your pets. We treat every animal as if they were our own.');
  const headerImage = getContent('team', 'header', 'image_url', 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80');

  const introSubtitle = getContent('team', 'intro', 'subtitle', 'Our Caring & Compassionate Veterinary Team!');
  const introTitle = getContent('team', 'intro', 'title', 'Meet the Veterinarians & Team');
  const introParagraph = getContent('team', 'intro', 'paragraph', 'Meet the Veterinarians & Team of Fisher Mills Animal Hospital in Cambridge, Ontario! We’re pleased to provide exceptional vet care for your pets!');

  const drGuptaName = getContent('team', 'dr_gupta', 'name', 'Dr. Adarsh Gupta');
  const drGuptaTitle = getContent('team', 'dr_gupta', 'title', 'Veterinarian');
  const drGuptaBio = getContent('team', 'dr_gupta', 'bio', 'Dr. Adarsh Gupta graduated from the Faculty of Veterinary Medicine at the College of Veterinary Sciences in Hisar, India, in 1976. With a remarkable career spanning over four decades, Dr. Gupta has dedicated himself to delivering exceptional care and service to the community.\n\nAfter relocating to Canada in 2001, Dr. Gupta obtained accreditation from the Canadian Veterinary Medical Association (CVMA) in 2008. He served the Canadian Food Inspection Agency (CFIA) for over 14 years, further enriching his expertise.\n\nDr. Gupta gained valuable experience working at various clinics across the Greater Toronto Area (GTA), where he received extensive training in emergency medicine and critical care. His special interests lie in soft tissue surgeries and internal medicine, areas in which he has developed considerable expertise.\n\nIn 2013, Dr. Gupta became the proud owner of Fisher Mills Animal Hospital, where he continues to practice veterinary medicine with passion and dedication. Driven by a commitment to delivering high-quality care, Dr. Gupta works closely with pets and their owners, ensuring they receive the best possible treatment and support.');
  const drGuptaQuote = getContent('team', 'dr_gupta', 'quote', '"Driven by a commitment to delivering high-quality care, ensuring pets receive the best possible treatment."');
  const drGuptaImage = getContent('team', 'dr_gupta', 'image_url', 'https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528841/dr-adarsh-gupta_kaq6u6.jpg');

  const drSinghName = getContent('team', 'dr_singh', 'name', 'Dr. Manika Singh');
  const drSinghTitle = getContent('team', 'dr_singh', 'title', 'Veterinarian');
  const drSinghBio = getContent('team', 'dr_singh', 'bio', 'Dr. Manika Singh joined Fisher Mills Animal Hospital in May 2023, bringing a wealth of experience and knowledge to our team. She earned her veterinary medicine degree from Pantnagar University, India, in 2010, and furthered her education with research programs at Cornell University, USA, and the University of Guelph, Canada. Dr. Manika has received certification from the Canadian Veterinary Medical Association (CVMA).\n\nBefore moving to Canada in 2020, Dr. Singh worked as a mixed animal veterinarian with the State Department in India for 8 years, where she received specialized training in small animal surgery and animal welfare through a program launched by Humane Society International (HSI). Her interests lie in internal medicine, clinical nutrition and soft tissue surgeries. She stays current with the latest developments in veterinary medicine and clinical nutrition. She believes that animal nutrition principles and feeding practices play a crucial role in animal healthcare and disease management.\n\nDr. Manika\'s compassion and dedication make her a valuable addition to our team. Outside of work, she\'s a devoted mom to her 11-year-old son and passionate about travelling and music.');
  const drSinghQuote = getContent('team', 'dr_singh', 'quote', '"Animal nutrition principles and feeding practices play a crucial role in animal healthcare and disease management."');
  const drSinghImage = getContent('team', 'dr_singh', 'image_url', 'https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528853/dr-manika-singh_asdzbs.jpg');

  const ctaTitle = getContent('team', 'cta', 'title', 'Ready to make an appointment?');
  const ctaButtonText = getContent('team', 'cta', 'button_text', 'Book Now!');

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <div ref={heroRef} className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden pt-24">
        <motion.div 
          style={{ y: heroY }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img 
            src={headerImage} 
            alt="Veterinary Team" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto mt-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 uppercase tracking-wider"
          >
            {headerTitle}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 leading-relaxed"
          >
            {headerSubtitle}
          </motion.p>
        </div>
      </div>

      {/* Team Content */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          
          {/* Intro Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-24"
          >
            <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-3">{introSubtitle}</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              {introTitle}
            </h3>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              {introParagraph}
            </p>
            <p className="text-lg text-gray-600 font-medium">
              {getContent('team', 'intro', 'call_text', 'Please call us at')} <a href={`tel:${getContent('common', 'contact', 'phone_raw', '5192602900')}`} className="text-secondary hover:underline font-bold">{getContent('common', 'contact', 'phone', '(519) 260-2900')}</a> {getContent('team', 'intro', 'call_text_suffix', 'to speak to one of our caring veterinary staff members!')}
            </p>
          </motion.div>

          {/* Dr. Gupta (Image Left, Text Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-48 lg:mb-64">
            {/* Image Side */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square rounded-full overflow-hidden bg-slate-200 relative w-[90%] mx-auto lg:mx-0 lg:w-[85%]">
                <img 
                  src={drGuptaImage} 
                  alt={drGuptaName} 
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Quote Box */}
              <div className="absolute -bottom-32 lg:-bottom-40 right-0 lg:-right-4 w-[75%] bg-primary text-white p-6 md:p-8 shadow-2xl rounded-tl-3xl rounded-br-3xl">
                <Quote className="w-8 h-8 text-secondary mb-3" />
                <p className="text-base md:text-lg italic font-serif mb-3 leading-relaxed">
                  {drGuptaQuote}
                </p>
                <p className="text-xs md:text-sm font-bold tracking-widest uppercase text-white/80">
                  — {drGuptaName}
                </p>
              </div>
            </motion.div>

            {/* Text Side */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8 }}
              className="space-y-6 lg:pl-8 mt-16 lg:mt-0"
            >
              <div>
                <h4 className="text-sm font-bold tracking-widest text-secondary uppercase mb-3">{drGuptaTitle}</h4>
                <h3 className="text-4xl md:text-5xl font-serif text-primary mb-6">{drGuptaName}</h3>
              </div>
              <div className="space-y-4 text-gray-600 leading-relaxed whitespace-pre-line">
                {drGuptaBio}
              </div>
            </motion.div>
          </div>

          {/* Dr. Singh (Text Left, Image Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24 lg:mb-32">
            {/* Text Side (First on Desktop, Second on Mobile) */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8 }}
              className="space-y-6 lg:pr-8 order-2 lg:order-1 mt-16 lg:mt-0"
            >
              <div>
                <h4 className="text-sm font-bold tracking-widest text-secondary uppercase mb-3">{drSinghTitle}</h4>
                <h3 className="text-4xl md:text-5xl font-serif text-primary mb-6">{drSinghName}</h3>
              </div>
              <div className="space-y-4 text-gray-600 leading-relaxed whitespace-pre-line">
                {drSinghBio}
              </div>
            </motion.div>

            {/* Image Side (Second on Desktop, First on Mobile) */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8 }}
              className="relative order-1 lg:order-2"
            >
              <div className="aspect-square rounded-full overflow-hidden bg-slate-200 relative w-[90%] mx-auto lg:ml-auto lg:mr-0 lg:w-[85%]">
                <img 
                  src={drSinghImage} 
                  alt={drSinghName} 
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Quote Box */}
              <div className="absolute -bottom-32 lg:-bottom-40 left-0 lg:-left-4 w-[75%] bg-primary text-white p-6 md:p-8 shadow-2xl rounded-tr-3xl rounded-bl-3xl">
                <Quote className="w-8 h-8 text-secondary mb-3" />
                <p className="text-base md:text-lg italic font-serif mb-3 leading-relaxed">
                  {drSinghQuote}
                </p>
                <p className="text-xs md:text-sm font-bold tracking-widest uppercase text-white/80">
                  — {drSinghName}
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <div className="bg-primary pt-16 pb-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white uppercase tracking-wider">
            {ctaTitle}
          </h2>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-appointment-popup'))}
            className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-primary transition-colors uppercase tracking-wider text-sm"
          >
            {ctaButtonText}
          </button>
        </div>
      </div>
    </div>
  );
}
