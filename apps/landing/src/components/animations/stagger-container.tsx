"use client"

import { motion, type HTMLMotionProps } from "framer-motion"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

interface StaggerContainerProps extends HTMLMotionProps<"div"> {
  staggerDelay?: number
}

export function StaggerContainer({
  children,
  staggerDelay,
  ...props
}: StaggerContainerProps) {
  const variants = staggerDelay
    ? {
        ...containerVariants,
        visible: {
          ...containerVariants.visible,
          transition: { staggerChildren: staggerDelay },
        },
      }
    : containerVariants

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate="visible"
      {...props}
    >
      {children}
    </motion.div>
  )
}
