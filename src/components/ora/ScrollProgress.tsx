import { motion, useScroll, useTransform } from "motion/react";

/**
 * Scroll progress bar styled as the ORA brand horizon —
 * black ink segment followed by an ember segment, both
 * extending in sync with page scroll.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const blackScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const orangeScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-[2px] w-full">
      <motion.div
        style={{
          scaleX: blackScale,
          transformOrigin: "left",
          backgroundColor: "var(--ink)",
          width: "52%",
        }}
        className="h-full"
      />
      <motion.div
        style={{
          scaleX: orangeScale,
          transformOrigin: "left",
          backgroundColor: "var(--ember)",
          width: "48%",
        }}
        className="h-full"
      />
    </div>
  );
}
