import { useRef, useState, useCallback, useEffect } from "react";
import HTMLFlipBook from "react-pageflip";
import { motion, AnimatePresence } from "framer-motion";
import data from "../../data/data";
import BookPages from "./BookPages";

/* ─── animation variants ──────────────────────────────────────── */
const sectionVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

const hintVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 1.4, duration: 0.6, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.4, ease: "easeIn" },
  },
};

const sheenVariants = {
  animate: {
    x: ["−100%", "220%"],
    transition: {
      duration: 3.2,
      ease: "linear",
      repeat: Infinity,
      repeatDelay: 7,
    },
  },
};

/* ─── component ───────────────────────────────────────────────── */
export default function Book() {
  const bookRef = useRef(null);
  const pages = data.book ?? [];
  const totalPages = pages.length;

  const [currentPage, setCurrentPage] = useState(0);
  const [hintVisible, setHintVisible] = useState(true);

  /* hide hint once the user flips for the first time */
  const handleFlip = useCallback((e) => {
    setCurrentPage(e.data);
    setHintVisible(false);
  }, []);

  /* also hide hint on first user interaction with the book */
  const dismissHint = useCallback(() => setHintVisible(false), []);

  /* keyboard navigation */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") bookRef.current?.pageFlip().flipNext();
      if (e.key === "ArrowLeft") bookRef.current?.pageFlip().flipPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isFirstPage = currentPage === 0;
  const isLastPage = currentPage >= totalPages - 1;

  return (
    <section
      className="section book-section"
      id="book-section"
      aria-label="Our story book"
    >
      {/* ── book wrapper ── */}
      <motion.div
        className="book-container"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        onClick={dismissHint}
        role="presentation"
      >
        {/* flipbook */}
        <HTMLFlipBook
          ref={bookRef}
          width={450}
          height={600}
          size="stretch"
          minWidth={280}
          maxWidth={520}
          minHeight={380}
          maxHeight={780}
          showCover
          drawShadow
          flippingTime={900}
          useMouseEvents
          clickEventForward
          showPageCorners
          swipeDistance={30}
          startPage={0}
          autoSize
          className="my-book"
          onFlip={handleFlip}
          onChangeState={dismissHint}
        >
          {pages.map((item, index) => (
            <BookPages key={index} item={item} pageNumber={index} />
          ))}
        </HTMLFlipBook>

        {/* light-sweep sheen */}
        <motion.div
          aria-hidden="true"
          className="book-sheen"
          variants={sheenVariants}
          animate="animate"
          style={{
            position: "absolute",
            inset: 0,
            width: "40%",
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)",
            transform: "skewX(-18deg)",
            pointerEvents: "none",
            zIndex: 10,
          }}
        />
      </motion.div>

      {/* ── page counter ── */}
      <motion.p
        className="book-page-counter"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        aria-live="polite"
        aria-atomic="true"
      >
        {currentPage + 1} / {totalPages}
      </motion.p>

      {/* ── navigation buttons ── */}
      <motion.div
        className="book-nav"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.5 }}
      >
        <button
          className="book-nav__btn"
          onClick={() => bookRef.current?.pageFlip().flipPrev()}
          disabled={isFirstPage}
          aria-label="Previous page"
        >
          ←
        </button>

        <button
          className="book-nav__btn"
          onClick={() => bookRef.current?.pageFlip().flipNext()}
          disabled={isLastPage}
          aria-label="Next page"
        >
          →
        </button>
      </motion.div>

      {/* ── animated hint ── */}
      <AnimatePresence>
        {hintVisible && (
          <motion.p
            key="hint"
            className="handwriting book-hint"
            variants={hintVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            aria-hidden="true"
          >
            Swipe or click to flip the pages of our story&nbsp;📖
          </motion.p>
        )}
      </AnimatePresence>
    </section>
  );
}
