import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ROSARY_SVG = (
  <svg viewBox="0 0 24 80" fill="currentColor" className="w-full h-full">
    {/* Beads */}
    <circle cx="12" cy="10" r="2.5" />
    <circle cx="12" cy="22" r="2.5" />
    <circle cx="12" cy="34" r="2.5" />
    <circle cx="12" cy="46" r="2.5" />
    <circle cx="12" cy="58" r="2.5" />
    
    {/* Dotted Connections */}
    <rect x="11.5" y="14" width="1" height="6.5" opacity="0.8" />
    <rect x="11.5" y="26" width="1" height="6.5" opacity="0.8" />
    <rect x="11.5" y="38" width="1" height="6.5" opacity="0.8" />
    <rect x="11.5" y="50" width="1" height="6.5" opacity="0.8" />
    <rect x="11.5" y="62" width="1" height="6.5" opacity="0.8" />

    {/* Cross */}
    <rect x="10" y="70" width="4" height="10" rx="1" />
    <rect x="7" y="73" width="10" height="3" rx="1" />
  </svg>
);

interface FallingItem {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
  startRotation: number;
  endRotation: number;
}

const FallingRosaries = () => {
  const [items, setItems] = useState<FallingItem[]>([]);

  useEffect(() => {
    let id = 0;
    const spawn = () => {
      const startRot = Math.random() * 360; // Random starting angle
      const newItem: FallingItem = {
        id: id++,
        left: Math.random() * 100,
        delay: 0,
        duration: 8 + Math.random() * 6, // Slightly faster to handle more items visually gracefully
        size: 15 + Math.random() * 20, 
        opacity: 0.3 + Math.random() * 0.4, // Much more visible/higher opacity
        startRotation: startRot,
        endRotation: startRot + (90 + Math.random() * 180), // Always clockwise (positive addition)
      };
      // Keep more items on screen at once
      setItems((prev) => [...prev.slice(-30), newItem]); 
    };

    // Initial batch (more items)
    for (let i = 0; i < 12; i++) setTimeout(spawn, i * 300);

    // Spawn more frequently (every 800ms)
    const interval = setInterval(spawn, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <AnimatePresence>
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{ y: -100, x: -20, rotate: item.startRotation }}
            animate={{ y: "120vh", x: "10vw", rotate: item.endRotation }}
            exit={{ opacity: 0 }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              ease: "linear",
            }}
            onAnimationComplete={() =>
              setItems((prev) => prev.filter((i) => i.id !== item.id))
            }
            className="absolute text-[#75CAEB]" // Brighter, realçado custom blue color instead of default primary
            style={{
              left: `${item.left}%`,
              width: item.size,
              height: item.size * 3.33,
              opacity: item.opacity,
            }}
          >
            {ROSARY_SVG}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default FallingRosaries;

