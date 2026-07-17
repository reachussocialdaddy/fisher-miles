import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Heart, ShieldCheck, Stethoscope, Bone, PawPrint } from "lucide-react";
import { useContent } from "../context/ContentContext";

export default function About() {
  const ref = useRef(null);
  const { getContent } = useContent();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const textY = useTransform(scrollYProgress, [0, 1], ["20%", "-10%"]);
  
  // Floating elements parallax
  const float1Y = useTransform(scrollYProgress, [0, 1], ["0%", "-150%"]);
  const float2Y = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const float3Y = useTransform(scrollYProgress, [0, 1], ["50%", "-80%"]);
  const floatRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
  };

  const aboutTitle = getContent('home', 'about', 'title', 'Award-Winning Veterinary Care');
  const aboutDescription = getContent('home', 'about', 'description', `At Fisher Mills Animal Hospital, we believe that every pet deserves the highest standard of medical care. Our state-of-the-art facility is equipped with the latest technology, but it's our compassionate approach that truly sets us apart.`);
  const aboutImage = getContent('home', 'about', 'image_url', 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&q=80');
  
  const newClientsTitle = getContent('new-clients', 'header', 'title', 'New Clients');
  const newClientsSubtitle = getContent('new-clients', 'header', 'subtitle', 'We know you will be very happy with our services. Our veterinarians and staff are devoted to staying on top of the latest diagnostics, treatments, and wellness programs to maintain your pet’s optimal health. Let’s work together to keep your beloved furry friend happy and healthy!');

  return (
    <section ref={ref} id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Parallax Background Elements */}
      <motion.div 
        className="absolute top-20 left-10 text-secondary/10 pointer-events-none"
        style={{ y: float1Y, rotate: floatRotate }}
      >
        <PawPrint size={120} />
      </motion.div>
      <motion.div 
        className="absolute bottom-40 right-20 text-primary/5 pointer-events-none"
        style={{ y: float2Y, rotate: floatRotate }}
      >
        <Bone size={160} />
      </motion.div>
      <motion.div 
        className="absolute top-1/2 left-1/3 text-secondary/5 pointer-events-none"
        style={{ y: float3Y, rotate: floatRotate }}
      >
        <Heart size={80} />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl group"
          >
            <motion.div 
              className="absolute inset-0 origin-center"
              style={{ y: imgY, scale: imgScale }}
            >
              <img
                src={aboutImage}
                alt="Veterinarian examining a dog"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex items-end p-8">
                <p className="text-white text-2xl font-medium tracking-wide drop-shadow-lg">
                  "Where your pets are treated like family."
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            style={{ y: textY }} 
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-3">About Us</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
                {aboutTitle}
              </h3>
            </motion.div>
            
            <motion.p variants={itemVariants} className="text-lg text-gray-600 leading-relaxed">
              {aboutDescription}
            </motion.p>

            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
              <div className="flex items-start space-x-4 group">
                <div className="p-3 bg-secondary/10 rounded-2xl text-secondary transition-colors group-hover:bg-secondary group-hover:text-white">
                  <Stethoscope size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Expert Vets</h4>
                  <p className="text-sm text-gray-500">Board-certified specialists dedicated to your pet's health.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 group">
                <div className="p-3 bg-secondary/10 rounded-2xl text-secondary transition-colors group-hover:bg-secondary group-hover:text-white">
                  <Heart size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Compassionate</h4>
                  <p className="text-sm text-gray-500">We treat every animal with the love and respect they deserve.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="p-3 bg-secondary/10 rounded-2xl text-secondary transition-colors group-hover:bg-secondary group-hover:text-white">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Award Winning</h4>
                  <p className="text-sm text-gray-500">Recognized locally and nationally for excellence in care.</p>
                </div>
              </div>
            </motion.div>

            <motion.button 
              onClick={() => window.location.hash = '#team'}
              variants={itemVariants} 
              className="mt-8 px-8 py-4 bg-secondary text-white rounded-full font-bold shadow-lg shadow-secondary/30 hover:bg-secondary/90 transition-all hover:-translate-y-1"
            >
              Learn More About Our Team
            </motion.button>
          </motion.div>
        </div>

        {/* New Clients Section */}
        <motion.div 
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-32 bg-white rounded-3xl p-10 md:p-16 shadow-2xl border border-gray-100 text-center max-w-4xl mx-auto relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10">
            <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-4">New Clients</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              {newClientsTitle}
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {newClientsSubtitle}
            </p>
            <button 
              onClick={() => window.location.hash = '#new-clients'}
              className="px-8 py-3 bg-primary text-white rounded-full font-bold shadow-lg hover:bg-primary/90 transition-all hover:-translate-y-1"
            >
              Learn More
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
