import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Home from "./components/Home";
import About from "./components/About";
import Book from "./components/book/Book";
import ScrapbookScene from "./components/ScrapbookScene";

function App() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 2000);

    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === "BUTTON" ||
        target.closest("button") ||
        target.tagName === "A" ||
        target.closest(".fact-item") ||
        target.closest(".photobooth-strip") ||
        target.closest(".custom-cursor")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="app-root">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="preloader"
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 10000,
              background: "var(--bg-base)",
              display: "grid",
              placeItems: "center",
            }}
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="handwriting"
              style={{ fontSize: "3.5rem", color: "var(--primary-dark)" }}
            >
              Loading Memories... 💗
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ScrapbookScene />

      {/* Interactive Cursor with Trail */}
      <motion.div
        className={`custom-cursor ${isHovering ? "hovering" : ""}`}
        animate={{
          x: cursorPos.x,
          y: cursorPos.y,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 250, mass: 0.5 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
      <motion.div
        animate={{ x: cursorPos.x, y: cursorPos.y }}
        transition={{
          type: "spring",
          damping: 40,
          stiffness: 150,
          mass: 0.8,
          delay: 0.05,
        }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "8px",
          height: "8px",
          background: "var(--primary)",
          borderRadius: "50%",
          opacity: 0.3,
          pointerEvents: "none",
          zIndex: 9998,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 1.5 }}
      >
        <Home />
        <About />
        <Book />
      </motion.main>

      {/* Global Background Decorations - Refined */}
      <div className="bg-blobs" style={{ pointerEvents: "none", opacity: 0.4 }}>
        <div
          className="blob"
          style={{
            background: "var(--primary)",
            width: "600px",
            height: "600px",
            top: "20%",
            left: "-10%",
          }}
        ></div>
        <div
          className="blob"
          style={{
            background: "var(--secondary)",
            width: "500px",
            height: "500px",
            bottom: "-10%",
            right: "-5%",
            animationDelay: "-10s",
          }}
        ></div>
      </div>
    </div>
  );
}

export default App;
