import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Award, Star } from "lucide-react";
import { useContent } from "../context/ContentContext";

export default function Awards() {
  const ref = useRef(null);
  const { getContent } = useContent();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  const bgImage = getContent('home', 'awards', 'bg_image', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80');
  const title = getContent('home', 'awards', 'title', 'Voted Best Animal Hospital');
  const description = getContent('home', 'awards', 'description', 'We are proud to be recognized by our community and peers for our dedication to veterinary excellence and compassionate care.');

  const dynamicAwards = [
    { 
      year: getContent('home', 'awards', 'award_1_year', '2023'), 
      title: getContent('home', 'awards', 'award_1_title', 'Reader\'s Choice Award') 
    },
    { 
      year: getContent('home', 'awards', 'award_2_year', '2024'), 
      title: getContent('home', 'awards', 'award_2_title', 'Excellence in Veterinary Care') 
    },
    { 
      year: getContent('home', 'awards', 'award_3_year', '2025'), 
      title: getContent('home', 'awards', 'award_3_title', 'Top Rated Local Vet') 
    },
  ];

  return (
    <section ref={ref} className="relative py-32 overflow-hidden bg-primary text-white">
      {/* Parallax Background Image */}
      <motion.div
        className="absolute inset-0 z-0 opacity-20 origin-center"
        style={{
          y: bgY,
          scale: bgScale,
          backgroundImage: `url('${bgImage}')`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center justify-center p-4 bg-secondary/20 rounded-full mb-8 backdrop-blur-sm border border-secondary/30"
        >
          <Award size={48} className="text-secondary" />
        </motion.div>

        <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
          {title}
        </h2>
        <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-16 leading-relaxed">
          {description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {dynamicAwards.map((award, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 hover:bg-white/20 transition-colors"
            >
              <div className="flex justify-center mb-4 text-yellow-400">
                <Star fill="currentColor" size={24} />
                <Star fill="currentColor" size={24} />
                <Star fill="currentColor" size={24} />
                <Star fill="currentColor" size={24} />
                <Star fill="currentColor" size={24} />
              </div>
              <h3 className="text-3xl font-bold text-secondary mb-2">{award.year}</h3>
              <p className="text-lg font-medium">{award.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
