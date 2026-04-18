import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Heart, Sparkles, Star } from "lucide-react";
import { useEffect, useState } from "react";

const Ornament = ({ icon: Icon, delay, x, y, size, rotate, parallaxY }) => (
  <motion.div
    style={{ 
      position: "fixed", 
      left: x, 
      top: y, 
      color: "var(--primary)",
      opacity: 0.1,
      y: parallaxY,
      zIndex: -1
    }}
    animate={{ 
      rotate: [rotate, rotate + 20, rotate],
      scale: [1, 1.1, 1]
    }}
    transition={{ 
      duration: 5 + Math.random() * 5, 
      repeat: Infinity, 
      delay 
    }}
  >
    <Icon size={size} />
  </motion.div>
);

export default function ScrapbookScene() {
  const { scrollY } = useScroll();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const parallax1 = useTransform(scrollY, [0, 1000], [0, -200]);
  const parallax2 = useTransform(scrollY, [0, 1000], [0, -400]);
  const parallax3 = useTransform(scrollY, [0, 1000], [0, -100]);

  return (
    <div className="scrapbook-scene" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: -1 }}>
      <div className="grain-texture" />
      
      {/* Dynamic Gradients */}
      <motion.div 
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 133, 162, 0.08) 0%, transparent 60%)`
        }}
      />

      {/* Floating Ornaments */}
      <Ornament icon={Heart} x="10%" y="15%" size={120} rotate={15} delay={0} parallaxY={parallax1} />
      <Ornament icon={Star} x="85%" y="20%" size={80} rotate={-10} delay={1} parallaxY={parallax2} />
      <Ornament icon={Sparkles} x="5%" y="70%" size={100} rotate={5} delay={2} parallaxY={parallax3} />
      <Ornament icon={Heart} x="80%" y="80%" size={60} rotate={-20} delay={0.5} parallaxY={parallax1} />

      {/* Glass Orbs */}
      <motion.div
        className="glass-premium"
        style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          top: "30%",
          right: "-50px",
          opacity: 0.1,
          y: parallax2
        }}
      />
      <motion.div
        className="glass-premium"
        style={{
          position: "absolute",
          width: "200px",
          height: "200px",
          borderRadius: "50%",
          bottom: "10%",
          left: "-30px",
          opacity: 0.05,
          y: parallax1
        }}
      />
    </div>
  );
}
