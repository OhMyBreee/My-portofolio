"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

/** A photo on the desk. With a mouse it can be picked up and moved; touch keeps scrolling the page. */
export function DragPhoto({ children, tilt }: { children: React.ReactNode; tilt: number }) {
  const [canDrag, setCanDrag] = useState(false);
  useEffect(() => setCanDrag(window.matchMedia("(pointer: fine)").matches), []);

  return (
    <motion.figure
      drag={canDrag}
      dragConstraints={{ left: -160, right: 160, top: -120, bottom: 120 }}
      dragElastic={0.25}
      dragTransition={{ power: 0.15, timeConstant: 160 }}
      style={{ rotate: tilt }}
      whileHover={canDrag ? { rotate: tilt / 3 } : undefined}
      whileDrag={{ scale: 1.05, rotate: 0, zIndex: 10, cursor: "grabbing" }}
      className="scrap-photo pointer-fine:cursor-grab"
    >
      {children}
    </motion.figure>
  );
}
