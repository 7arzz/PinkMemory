import { motion } from "framer-motion";
import { Sparkles, Star, Smile, Heart as HeartIcon } from "lucide-react";
import data from "../data/data";

const icons = [<Sparkles />, <Star />, <Smile />];

export default function About() {
  return (
    <section className="section about" id="about-section">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        style={{ width: "100%", maxWidth: "1200px", position: "relative" }}
      >
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <motion.h2 
                className="title" 
                style={{ fontSize: "4.5rem", marginBottom: "0.5rem" }}
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring" }}
            >
                About You <span className="handwriting">💗</span>
            </motion.h2>
            <motion.p 
                className="handwriting" 
                style={{ fontSize: "2.2rem", color: "var(--text-muted)" }}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
            >
                {data.about.name} — {data.about.desc}
            </motion.p>
        </div>

        {/* Floating Stickers */}
        <motion.div 
            className="sticker sticker--heart" 
            style={{ top: "40%", right: "5%", color: "var(--primary)" }}
        >
            <HeartIcon fill="currentColor" size={40} />
        </motion.div>

        <div className="facts-grid" style={{ perspective: "1000px" }}>
          {data.about.facts.map((fact, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50, rotate: i % 2 === 0 ? -2 : 2 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ 
                rotate: 0,
                y: -10,
                scale: 1.02,
                boxShadow: "var(--shadow-lg)"
              }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
              className="glass-premium fact-item"
              style={{ padding: "2.5rem 2rem", background: "white" }}
            >
              <div className="fact-icon" style={{ marginBottom: "1rem" }}>
                {icons[i % icons.length]}
              </div>
              <p style={{ fontSize: "1.3rem", fontWeight: "600", color: "var(--text-main)" }}>{fact}</p>
            </motion.div>
          ))}
        </div>

        {/* Photobooth Strip — Upgraded */}
        <div className="photobooth-container" style={{ marginTop: "6rem" }}>
          <motion.div 
            initial={{ opacity: 0, x: -50, rotate: -10 }}
            whileInView={{ opacity: 1, x: 0, rotate: -4 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="photobooth-strip"
            style={{ position: "relative", padding: "15px 15px 0" }}
          >
            {/* Washi Tape Decorators */}
            <div className="washi-tape" style={{ top: "-15px", left: "50%", transform: "translateX(-50%) rotate(2deg)", opacity: 0.7 }} />
            <div className="washi-tape" style={{ bottom: "40px", right: "-30px", width: "80px", transform: "rotate(45deg)", opacity: 0.4 }} />

            {data.about.photobooth.map((photo, i) => (
              <div key={i} className="photobooth-photo">
                <img src={photo} alt={`Photobooth ${i + 1}`} />
              </div>
            ))}
            <div className="photobooth-footer" style={{ padding: "1.5rem 0.5rem" }}>
               <span className="photobooth-caption" style={{ fontSize: "2rem" }}>Sweet Moments</span>
               <span className="photobooth-date" style={{ fontSize: "0.8rem", marginTop: "5px" }}>APRIL 2026</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-premium"
            style={{ maxWidth: "450px", padding: "3rem", alignSelf: "center", position: "relative" }}
          >
             {/* Decorative Sparkle */}
            <div style={{ position: "absolute", top: "-15px", right: "-15px", fontSize: "2rem" }}>✨</div>
            
            <h3 className="handwriting" style={{ fontSize: "2.8rem", marginBottom: "1.5rem", color: "var(--primary-dark)" }}>
                Every laugh is a treasure...
            </h3>
            <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", lineHeight: "1.8" }}>
              Creating this for you has been a journey through our most beautiful days. 
              Each photo and each fact is a piece of the magic that makes you who you are.
              You are my favorite story.
            </p>
            
            <motion.div 
                style={{ marginTop: "2rem", display: "flex", gap: "0.5rem" }}
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <HeartIcon size={20} fill="var(--primary)" color="var(--primary)" />
                <HeartIcon size={20} fill="var(--primary-light)" color="var(--primary-light)" />
                <HeartIcon size={20} fill="var(--primary)" color="var(--primary)" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Extreme Decorative Layer */}
      <motion.div 
        animate={{ y: [0, -30, 0], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 6, repeat: Infinity }}
        style={{ position: "absolute", top: "5%", right: "15%", pointerEvents: "none" }}
      >
        <Sparkles size={180} color="var(--primary)" />
      </motion.div>
    </section>
  );
}
