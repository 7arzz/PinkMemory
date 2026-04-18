import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import data from "../data/data";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.8, 
        ease: [0.34, 1.56, 0.64, 1],
        staggerChildren: 0.05,
        delayChildren: 0.2
      }
    }
  };

  const letterVariants = {
    hidden: { y: 40, opacity: 0, rotate: -10 },
    visible: { 
      y: 0, 
      opacity: 1, 
      rotate: 0,
      transition: { type: "spring", stiffness: 200, damping: 12 }
    }
  };

  return (
    <section className="section home">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="glass-card home-content luminous"
        style={{ padding: "4rem" }}
      >
        <h1 className="title" style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0.1rem" }}>
          {data.home.title.split("").map((letter, i) => (
            <motion.span
              key={i}
              variants={letterVariants}
              style={{ display: "inline-block" }}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </h1>

        <motion.p 
          className="handwriting" 
          style={{ textAlign: "center", marginBottom: "3rem", fontSize: "2.5rem" }}
          initial={{ opacity: 0, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ delay: 1, duration: 1 }}
        >
          {data.home.subtitle}
        </motion.p>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <motion.button
            className="btn-primary floating"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              document.getElementById("about-section").scrollIntoView({ behavior: "smooth" })
            }
          >
            {data.home.button}
            <ChevronDown size={20} />
          </motion.button>
        </div>

        {/* Floating Sparkle Decoration */}
        <div style={{ position: "absolute", top: "20px", right: "20px", opacity: 0.4 }}>
            <motion.div animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 2 }}>
                ✨
            </motion.div>
        </div>
      </motion.div>

      {/* Decorative Ornaments (Home Section only) */}
      <div style={{ position: "absolute", bottom: "5%", left: "5%", opacity: 0.2 }}>
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 20, ease: "linear" }}>
              🌸
          </motion.div>
      </div>
    </section>
  );
}
