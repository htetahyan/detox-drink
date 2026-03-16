"use client"

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface RotatingTextProps {
  texts: string[];
  transitionType?: "blur" | "slide" | "scale";
  timing?: number;
  className?: string;
  pauseOnHover?: boolean;
}

export function RotatingText({
  texts,
  transitionType = "blur",
  timing = 2500,
  className = "",
  pauseOnHover = true,
}: RotatingTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPaused) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % texts.length);
    }, timing);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused, timing, texts.length]);

  const getVariants = () => {
    switch (transitionType) {
      case "slide":
        return {
          enter: { y: 50, opacity: 0, scale: 1, filter: "blur(0px)" },
          center: { y: 0, opacity: 1, scale: 1, filter: "blur(0px)" },
          centerSpring: { y: 0, opacity: 1, scale: 1, filter: "blur(0px)" },
          exit: { y: -50, opacity: 0, scale: 1, filter: "blur(0px)" },
        };
      case "scale":
        return {
          enter: { y: 0, opacity: 0, scale: 0.5, filter: "blur(0px)" },
          center: { y: 0, opacity: 1, scale: 1, filter: "blur(0px)" },
          centerSpring: {
            y: 0,
            opacity: 1,
            scale: [1, 1.1, 1],
            filter: "blur(0px)",
          },
          exit: { y: 0, opacity: 0, scale: 0.5, filter: "blur(0px)" },
        };
      case "blur":
      default:
        return {
          enter: { y: 0, opacity: 0, scale: 1, filter: "blur(10px)" },
          center: { y: 0, opacity: 1, scale: 1, filter: "blur(0px)" },
          centerSpring: { y: 0, opacity: 1, scale: 1, filter: "blur(0px)" },
          exit: { y: 0, opacity: 0, scale: 1, filter: "blur(10px)" },
        };
    }
  };

  const variants = getVariants();

  return (
    <span
      className={`inline-flex flex-col items-center justify-center overflow-hidden ${className}`}
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          variants={variants}
          initial="enter"
          animate={transitionType === "scale" ? ["center", "centerSpring"] : "center"}
          exit="exit"
          transition={{
            duration: 0.4,
            ease: "easeOut",
          }}
          className="inline-block"
        >
          {texts[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
