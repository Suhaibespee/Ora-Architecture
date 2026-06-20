import { motion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * ORA signature horizon — the black-to-orange split line from the logo,
 * used as a brand divider throughout the site.
 *
 * `split` controls where the black ends and orange begins (0–1).
 */
export function HorizonLine({
  className = "",
  split = 0.52,
  thickness = 2,
}: {
  className?: string;
  split?: number;
  thickness?: number;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      style={{ height: thickness }}
      aria-hidden
    >
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{
          transformOrigin: "left center",
          width: `${split * 100}%`,
          backgroundColor: "var(--ink)",
        }}
        className="absolute left-0 top-0 h-full"
      />
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        style={{
          transformOrigin: "left center",
          left: `${split * 100 - 4}%`,
          width: `${(1 - split) * 100 + 4}%`,
          backgroundColor: "var(--ember)",
        }}
        className="absolute top-0 h-full"
      />
    </div>
  );
}
