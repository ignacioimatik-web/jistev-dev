"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_IN_OUT } from "@/lib/motion";

/** Una columna de dígitos que rueda hasta el valor pedido. */
function Digit({ value, delay }: { value: number; delay: number }) {
  return (
    <span className="inline-block h-[1em] overflow-hidden align-baseline">
      <motion.span
        className="flex flex-col"
        initial={{ y: "0%" }}
        animate={{ y: `-${value * 10}%` }}
        transition={{ duration: 0.9, delay, ease: EASE_IN_OUT }}
      >
        {Array.from({ length: 10 }, (_, n) => (
          <span key={n} className="flex h-[1em] items-center justify-center leading-none">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/**
 * Contador tipo cuentakilómetros: cada dígito rueda hasta su valor, de las
 * unidades hacia arriba. El sufijo ("+", "-4 sem") queda quieto. Con
 * reduced-motion se muestra el número final, sin rodar.
 */
export function Odometer({
  value,
  className,
  delay = 0,
}: {
  value: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const m = value.match(/^(\d+)(.*)$/);
  if (!m || reduce) return <span className={className}>{value}</span>;
  const digits = m[1].split("");
  const suffix = m[2];
  return (
    <span className={cn("inline-flex items-baseline tabular-nums", className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="inline-flex items-baseline">
        {digits.map((d, i) => (
          <Digit
            key={i}
            value={parseInt(d, 10)}
            delay={delay + i * 0.08}
          />
        ))}
        {suffix && <span>{suffix}</span>}
      </span>
    </span>
  );
}
