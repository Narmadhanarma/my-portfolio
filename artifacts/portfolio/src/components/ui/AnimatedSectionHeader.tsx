
import React from "react";
import { motion, type Variants } from "framer-motion";

interface AnimatedSectionHeaderProps {
  number: string;
  title: string;
}

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 28, skewY: 4 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const numVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const barVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.7,
      delay: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function AnimatedSectionHeader({
  number,
  title,
}: AnimatedSectionHeaderProps) {
  const words = title.split(" ");

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="mb-16"
    >
      <h2 className="text-3xl md:text-5xl font-bold mb-4 flex flex-wrap items-baseline gap-x-3 overflow-hidden">
        <motion.span
          variants={numVariants}
          className="text-primary font-mono"
        >
          {number}
        </motion.span>

        {words.map((word, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={wordVariants}
            className="inline-block text-foreground"
          >
            {word}
          </motion.span>
        ))}
      </h2>

      <motion.div
        variants={barVariants}
        className="section-title-bar origin-left"
      />
    </motion.div>
  );
}
