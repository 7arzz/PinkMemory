import React, { forwardRef } from "react";
import { motion } from "framer-motion";

const BookPages = forwardRef(({ item, pageNumber }, ref) => {
  const isCover = item.type === "cover";
  const isBackCover = item.type === "back-cover";
  const isLeftPage = pageNumber % 2 !== 0; // In a spread, odd indices are usually left pages
  
  return (
    <div 
      className={`book-content ${isCover ? "book-content--front-cover" : ""} ${isBackCover ? "book-content--back-cover" : ""}`} 
      ref={ref} 
      style={{ 
        background: isCover || isBackCover
          ? undefined 
          : "linear-gradient(to right, #fdfbf7, #ffffff, #fdfbf7)",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Dynamic Gutter Shadow */}
      {!isCover && !isBackCover && (
        <div style={{
          position: "absolute",
          insetBlock: 0,
          insetInline: isLeftPage ? "auto" : 0,
          insetInlineEnd: isLeftPage ? 0 : "auto",
          width: "40px",
          background: isLeftPage 
            ? "linear-gradient(to left, rgba(0,0,0,0.15), transparent)"
            : "linear-gradient(to right, rgba(0,0,0,0.15), transparent)",
          zIndex: 5,
          pointerEvents: "none"
        }} />
      )}

      {/* Aged Paper Texture Layers */}
      <div className="page-texture" style={{ opacity: 0.4 }} />
      <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('https://www.transparenttextures.com/patterns/handmade-paper.png')",
          opacity: 0.15,
          pointerEvents: "none"
      }} />

      {(isCover || isBackCover) && (
        <>
          <div className="foil-border" style={{ border: "3px solid rgba(255, 215, 0, 0.6)" }} />
          <div style={{ padding: "40px", position: "relative", zIndex: 10, textAlign: "center" }}>
            <motion.div 
                style={{ position: "absolute", top: "-40px", left: "50%", transform: "translateX(-50%)", fontSize: "4rem" }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 3 }}
            >
              {/* Emoji removed */}
            </motion.div>
            
            <h1 className="title cover-title" style={{ fontSize: "3.5rem", marginBottom: "0.5rem", color: "white" }}>
              {item.title}
            </h1>
            
            <p className="handwriting" style={{ color: "rgba(255,255,255,1)", fontSize: "2rem", textShadow: "0 2px 10px rgba(0,0,0,0.2)" }}>
              {isCover ? "A Little Surprise 💖" : "Until Next Time... ✨"}
            </p>

            {isBackCover && (
                <div style={{ marginTop: "4rem", opacity: 0.9 }}>
                    <div style={{ fontSize: "1rem", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "8px", color: "var(--secondary)" }}>Handmade with Love</div>
                    <div className="handwriting" style={{ fontSize: "1.8rem", color: "white" }}>PinkMemory &copy; 2026</div>
                </div>
            )}
          </div>
        </>
      )}

      {item.type === "text" && (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            style={{ padding: "50px", textAlign: "center", position: "relative" }}
        >
          {/* Decorative Corner Element */}
          <div style={{ position: "absolute", top: "10px", right: "10px", opacity: 0.2, fontSize: "1.5rem" }}>✤</div>
          
          <p className="handwriting" style={{ fontSize: "2.5rem", lineHeight: "1.6", color: "#222" }}>
            {item.content}
          </p>
          <div style={{ marginTop: "3rem", color: "var(--primary)", opacity: 0.6, fontSize: "2rem" }}>
            ❦ ❦ ❦
          </div>
        </motion.div>
      )}

      {item.type === "image" && (
        <div style={{ padding: "30px", width: "100%", display: "flex", justifyContent: "center" }}>
          <motion.div 
            className="polaroid-frame" 
            style={{ position: "relative", transform: `rotate(${pageNumber % 2 === 0 ? 2 : -2}deg)` }}
            whileHover={{ rotate: 0, scale: 1.05 }}
          >
             {/* Fancy Washi Tape Corner */}
            <div style={{ 
                position: "absolute", 
                top: "-15px", 
                left: "-15px", 
                width: "60px", 
                height: "25px", 
                background: "rgba(255, 133, 162, 0.4)", 
                transform: "rotate(-40deg)",
                zIndex: 10,
                backdropFilter: "blur(1px)"
            }} />
            
            <img src={item.image} alt={item.caption} style={{ filter: "sepia(0.1) contrast(1.05)" }} />
            
            <p className="handwriting" style={{ marginTop: "25px", fontSize: "1.8rem", color: "#444" }}>
              {item.caption}
            </p>
          </motion.div>
        </div>
      )}

      {item.type === "closing" && (
        <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            style={{ padding: "40px", textAlign: "center" }}
        >
           <h2 className="handwriting" style={{ fontSize: "3.2rem", color: "var(--primary-dark)", textShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
              {item.content}
           </h2>
           <motion.div 
                style={{ marginTop: "50px", fontSize: "4.5rem", filter: "drop-shadow(0 10px 20px rgba(255,133,162,0.4))" }}
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
           >
              💝
           </motion.div>
        </motion.div>
      )}
    </div>
  );
});

BookPages.displayName = "BookPages";

export default BookPages;
