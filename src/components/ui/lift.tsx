"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const SPRING = { stiffness: 320, damping: 26, mass: 0.5 };
const MAX = 8; // px que la tarjeta acompaña al puntero

/**
 * Elevación suave al agarrar: con el ratón pulsado la tarjeta acompaña al
 * puntero unos píxeles y vuelve a su sitio con un muelle. En táctil y con
 * reduced-motion no hace nada (la tarjeta se queda quieta).
 */
export function Lift({
  children,
  className,
}: {
  children: (lifted: boolean) => ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [lifted, setLifted] = useState(false);

  const drop = () => {
    start.current = null;
    setLifted(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={reduce ? undefined : { x, y }}
      animate={{ scale: lifted ? 1.012 : 1 }}
      transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
      className={className}
      onPointerDown={(e) => {
        if (reduce || e.pointerType !== "mouse" || e.button !== 0) return;
        start.current = { x: e.clientX, y: e.clientY };
        setLifted(true);
      }}
      onPointerMove={(e) => {
        if (!start.current) return;
        const dx = e.clientX - start.current.x;
        const dy = e.clientY - start.current.y;
        x.set(Math.max(-MAX, Math.min(MAX, dx * 0.4)));
        y.set(Math.max(-MAX, Math.min(MAX, dy * 0.4)));
      }}
      onPointerUp={drop}
      onPointerCancel={drop}
      onPointerLeave={drop}
    >
      {children(lifted)}
    </motion.div>
  );
}
