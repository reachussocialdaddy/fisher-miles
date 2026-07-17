import { motion, useScroll, useTransform } from "motion/react";
import { PawPrint } from "lucide-react";
import React, { useEffect, useState } from "react";

interface FootprintProps {
  progress: number;
  x: number;
  y: number;
  rotation: number;
  size: number;
  colorClass: string;
}

export default function Footprints() {
  const { scrollYProgress } = useScroll();
  const [footprints, setFootprints] = useState<FootprintProps[]>([]);

  useEffect(() => {
    const newFootprints: FootprintProps[] = [];
    const totalSections = 4; // Alternate Left -> Right -> Left -> Right
    const footprintsPerSection = 5; // 5 steps per section = 20 total footprints for a realistic stride gap
    
    for (let s = 0; s < totalSections; s++) {
      const isLeftSide = s % 2 === 0;
      const baseX = isLeftSide ? 12 : 88; // Left side at 12%, Right side at 88%
      
      // Left side = Red (secondary), Right side = Blue (primary)
      const colorClass = isLeftSide ? "text-secondary" : "text-primary";
      
      for (let i = 0; i < footprintsPerSection; i++) {
        const sectionProgress = s / totalSections;
        // Spread footprints over 85% of the section, leaving a 15% gap before the next section
        const stepProgress = (i / footprintsPerSection) * (0.85 / totalSections); 
        const progress = sectionProgress + stepProgress;
        
        const isLeftFoot = i % 2 === 0;
        
        // Smaller horizontal gap for realistic animal walk (paws land closer to the center line)
        const stepOffsetX = isLeftFoot ? -1.5 : 1.5; 
        
        // Add a slight curve to the path
        const meander = Math.sin((i / footprintsPerSection) * Math.PI) * 1.5;
        const finalX = baseX + stepOffsetX + (isLeftSide ? meander : -meander);
        
        // Adjust rotation to make it look more like walking forward
        const rotation = 180 + (isLeftFoot ? -12 : 12) + (isLeftSide ? 5 : -5);

        newFootprints.push({
          progress,
          x: finalX,
          y: progress * 100, // % of screen height. Fewer footprints = larger vertical gap
          rotation: rotation,
          size: 28, // Slightly larger for better visibility
          colorClass,
        });
      }
    }
    setFootprints(newFootprints);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {footprints.map((fp, i) => (
        <Footprint 
          key={i} 
          fp={fp} 
          scrollYProgress={scrollYProgress} 
        />
      ))}
    </div>
  );
}

const Footprint: React.FC<{ fp: FootprintProps, scrollYProgress: any }> = ({ fp, scrollYProgress }) => {
  // Fade in quickly, stay visible briefly, then fade out
  const opacity = useTransform(scrollYProgress, (pos: number) => {
    const startFadeIn = fp.progress - 0.05;
    const endFadeIn = fp.progress;
    const startFadeOut = fp.progress + 0.10;
    const endFadeOut = fp.progress + 0.18;

    const maxOpacity = 0.35; // Vibrant but not overpowering

    if (pos < startFadeIn) return 0;
    if (pos >= startFadeIn && pos < endFadeIn) {
      return maxOpacity * ((pos - startFadeIn) / (endFadeIn - startFadeIn));
    }
    if (pos >= endFadeIn && pos < startFadeOut) return maxOpacity;
    if (pos >= startFadeOut && pos < endFadeOut) {
      return maxOpacity * (1 - ((pos - startFadeOut) / (endFadeOut - startFadeOut)));
    }
    return 0;
  });

  // Scale up as it steps
  const scale = useTransform(scrollYProgress, (pos: number) => {
    const startScale = fp.progress - 0.05;
    const endScale = fp.progress;

    if (pos < startScale) return 0.5;
    if (pos >= startScale && pos < endScale) {
      return 0.5 + 0.5 * ((pos - startScale) / (endScale - startScale));
    }
    return 1;
  });

  // Move forward effect (simulates stepping down/forward)
  const yOffset = useTransform(scrollYProgress, (pos: number) => {
    const startMove = fp.progress - 0.05;
    const endMove = fp.progress;

    if (pos < startMove) return -15; // Start slightly behind
    if (pos >= startMove && pos < endMove) {
      return -15 * (1 - ((pos - startMove) / (endMove - startMove)));
    }
    return 0; // Settle at final position
  });

  return (
    <motion.div
      style={{
        position: "absolute",
        left: `${fp.x}%`,
        top: `${fp.y}%`,
        opacity,
        scale,
        rotate: fp.rotation,
        y: yOffset,
      }}
      className={`${fp.colorClass} drop-shadow-sm`}
    >
      <PawPrint size={fp.size} fill="currentColor" />
    </motion.div>
  );
}
