import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Particle = ({ type, x, y, size, duration, delay }) => {
  const isHeart = type === "heart";
  
  return (
    <motion.div
      initial={{ x, y: "110vh", opacity: 0, scale: 0 }}
      animate={{ 
        y: "-10vh", 
        opacity: [0, 0.5, 0], 
        scale: [0, 1, 0.5],
        x: x + (Math.random() * 100 - 50)
      }}
      transition={{ 
        duration, 
        delay, 
        repeat: Infinity, 
        ease: "linear" 
      }}
      style={{
        position: "fixed",
        pointerEvents: "none",
        zIndex: -1,
        color: isHeart ? "#ff85a2" : "#ffccd5",
      }}
    >
      {isHeart ? (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ) : (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      )}
    </motion.div>
  );
};

export default function FloatingParticles() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      type: Math.random() > 0.5 ? "heart" : "star",
      x: Math.random() * 100 + "vw",
      size: Math.random() * 20 + 10,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 10
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: -1 }}>
      {particles.map(p => (
        <Particle key={p.id} {...p} />
      ))}
    </div>
  );
}
