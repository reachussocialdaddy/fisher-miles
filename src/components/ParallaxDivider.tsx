import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { PawPrint, Bone, Heart } from "lucide-react";

interface ParallaxDividerProps {
  image: string;
  text: string;
  overlay: "primary" | "secondary";
  direction?: "left" | "right";
  icon?: "paw" | "bone" | "heart";
}

export default function ParallaxDivider({ image, text, overlay, direction = "left", icon = "paw" }: ParallaxDividerProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const textX = useTransform(scrollYProgress, [0, 1], direction === "left" ? ["0%", "-30%"] : ["-30%", "0%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const overlayClass = overlay === "primary" ? "bg-primary/80" : "bg-secondary/80";
  const textColor = overlay === "primary" ? "text-secondary" : "text-primary";

  const IconComponent = icon === "paw" ? PawPrint : icon === "bone" ? Bone : Heart;

  // Create an array to repeat the text enough times to fill the screen and scroll smoothly
  const repeatedContent = Array(6).fill(null);

  return (
    <section ref={ref} className="relative h-[30vh] md:h-[40vh] overflow-hidden flex items-center justify-center border-y border-white/10">
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 w-full h-[140%] -top-[20%] z-0"
        style={{ y: bgY }}
      >
        <img src={image} alt="Divider" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className={`absolute inset-0 ${overlayClass} mix-blend-multiply`} />
        {/* Additional gradient for depth to blend with the background color */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-90" />
      </motion.div>

      {/* Scrolling Text */}
      <motion.div 
        className="relative z-10 w-full overflow-hidden flex flex-col items-center justify-center"
        style={{ opacity, scale }}
      >
        <motion.div style={{ x: textX }} className="flex whitespace-nowrap items-center gap-8 md:gap-16">
          {repeatedContent.map((_, i) => (
            <div key={i} className="flex items-center gap-8 md:gap-16">
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white/90 uppercase tracking-tighter drop-shadow-2xl">
                {text}
              </h2>
              <IconComponent className={`${textColor} w-12 h-12 md:w-16 md:h-16`} />
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Floating Elements */}
      <motion.div 
        className="absolute top-1/4 left-10 text-white/5 pointer-events-none"
        style={{ 
          y: useTransform(scrollYProgress, [0, 1], ["-50%", "150%"]), 
          rotate: useTransform(scrollYProgress, [0, 1], [0, 180]) 
        }}
      >
        <IconComponent className="w-24 h-24 md:w-32 md:h-32" />
      </motion.div>
      <motion.div 
        className="absolute bottom-1/4 right-10 text-white/5 pointer-events-none"
        style={{ 
          y: useTransform(scrollYProgress, [0, 1], ["50%", "-150%"]), 
          rotate: useTransform(scrollYProgress, [0, 1], [0, -180]) 
        }}
      >
        <IconComponent className="w-32 h-32 md:w-40 md:h-40" />
      </motion.div>
    </section>
  );
}
