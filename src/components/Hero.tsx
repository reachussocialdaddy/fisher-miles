import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useContent } from "../context/ContentContext";

export default function Hero() {
  const ref = useRef(null);
  const { getContent } = useContent();
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Background moves slower (cinematic depth)
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  
  // Text moves at a medium pace and fades out
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "80%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  
  // Foreground animals move faster (upwards relative to scroll)
  const animalY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  // Floating particles parallax
  const particle1Y = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  const particle2Y = useTransform(scrollYProgress, [0, 1], ["0%", "-200%"]);
  const particle3Y = useTransform(scrollYProgress, [0, 1], ["0%", "150%"]);

  const heroTitle = getContent('home', 'hero', 'title', 'Fisher Mills Animal Hospital');
  const heroSubtitle = getContent('home', 'hero', 'subtitle', 'Call Us today to make an appointment! (519) 260 2900');
  const heroImage = getContent('home', 'hero', 'image_url', 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80');
  const infoBox = getContent('home', 'hero', 'info_box', 'We Are Accepting New Patients\nWe Are Open Seven Days a Week\nMonday – Friday: 9:00 AM – 6:00 PM\nSaturday: 9:00 AM – 3:00 PM\nSunday: 10:00 AM – 3:00 PM\nHowever, we can be reached through e-mail for EMERGENCIES and we will advise accordingly.\nAccepting Elective Surgeries/Dental and Grooming. PLEASE CALL FOR BOOKINGS\nExam fee will be $100 for emergency visits of new and non-regular clients.\nWe are now providing grooming services! Call today to book your pet in!\nPets Need Tender Love & Care. Just like our Children');
  const dogImage = getContent('home', 'hero', 'dog_image', 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80');
  const catImage = getContent('home', 'hero', 'cat_image', 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80');

  return (
    <div
      ref={ref}
      className="relative w-full h-[100vh] overflow-hidden flex items-center justify-center bg-primary"
    >
      {/* Background Layer */}
      <motion.div
        className="absolute inset-0 z-0 origin-top"
        style={{
          y: backgroundY,
          scale: backgroundScale,
          backgroundImage: `url('${heroImage}')`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="absolute inset-0 bg-primary/60 mix-blend-multiply" />
      </motion.div>

      {/* Floating Particles for 3D Depth */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-4 h-4 rounded-full bg-white/20 blur-[1px] z-10"
        style={{ y: particle1Y }}
      />
      <motion.div 
        className="absolute top-1/3 right-1/4 w-6 h-6 rounded-full bg-secondary/30 blur-[2px] z-10"
        style={{ y: particle2Y }}
      />
      <motion.div 
        className="absolute bottom-1/3 left-1/3 w-8 h-8 rounded-full bg-white/10 blur-[3px] z-10"
        style={{ y: particle3Y }}
      />
      <motion.div 
        className="absolute top-1/2 right-1/3 w-3 h-3 rounded-full bg-secondary/40 blur-[1px] z-10"
        style={{ y: particle1Y }}
      />

      {/* Text Layer */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20"
        style={{ y: textY, opacity: textOpacity }}
      >
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight drop-shadow-lg"
        >
          Welcome To <br/>
          <span className="text-secondary">{heroTitle}</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="text-xl md:text-2xl text-white/90 font-medium drop-shadow-md mb-8"
        >
          {heroSubtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="bg-primary/80 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-2xl max-w-3xl mx-auto text-white/90 text-sm md:text-base space-y-3 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10">
            {infoBox.split('\n').map((line, i) => (
              <p key={i} className={
                i === 0 ? "font-bold text-secondary text-lg" :
                line.includes("PLEASE CALL FOR BOOKINGS") ? "font-semibold text-white mt-2" :
                line.includes("Exam fee") ? "text-secondary/90 italic" :
                line.includes("grooming services") ? "font-bold mt-2" :
                line.includes("Pets Need Tender Love") ? "text-xs uppercase tracking-widest mt-4 opacity-80" : ""
              }>
                {line}
              </p>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Animal Layer (Foreground) */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 z-20 flex justify-between items-end px-4 md:px-32 pointer-events-none origin-bottom"
        style={{ y: animalY }}
      >
        <img 
          src={dogImage} 
          alt="Happy Dog" 
          className="w-48 md:w-80 h-auto object-cover rounded-t-full border-4 border-white shadow-2xl transform -rotate-6 translate-y-16"
          referrerPolicy="no-referrer"
        />
        <img 
          src={catImage} 
          alt="Curious Cat" 
          className="w-40 md:w-64 h-auto object-cover rounded-t-full border-4 border-white shadow-2xl transform rotate-6 translate-y-16"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Foreground Gradient */}
      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-background to-transparent z-30 pointer-events-none" />
    </div>
  );
}
