import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface FadeInSectionProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'none';
  staggerChildren?: boolean;
}

export function FadeInSection({ children, delay = 0, className = "", direction = 'up', staggerChildren = false }: FadeInSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const directionOffset = {
    up: { y: 20, x: 0, scale: 1 },
    down: { y: -20, x: 0, scale: 1 },
    left: { x: 20, y: 0, scale: 1 },
    right: { x: -20, y: 0, scale: 1 },
    scale: { x: 0, y: 0, scale: 0.95 },
    none: { x: 0, y: 0, scale: 1 }
  };

  const containerVariants = {
    hidden: { 
      opacity: 0, 
      ...directionOffset[direction]
    },
    visible: {
      opacity: 1, 
      x: 0, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7, 
        delay, 
        ease: [0.16, 1, 0.3, 1],
        ...(staggerChildren && {
          staggerChildren: 0.1
        })
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
