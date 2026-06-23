"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  onClick?: () => void;
  padding?: "none" | "sm" | "md" | "lg";
}

export default function Card({
  children,
  className = "",
  glow = false,
  onClick,
  padding = "md",
}: CardProps) {
  const paddings = {
    none: "",
    sm: "p-3",
    md: "p-4",
    lg: "p-5",
  };

  return (
    <motion.div
      onClick={onClick}
      whileTap={onClick ? { scale: 0.98 } : {}}
      className={`rounded-2xl ${paddings[padding]} ${className}`}
      style={{
        background: "linear-gradient(145deg, #1a1a1a, #111111)",
        border: glow
          ? "1px solid rgba(212,175,55,0.35)"
          : "1px solid rgba(212,175,55,0.1)",
        boxShadow: glow
          ? "0 0 20px rgba(212,175,55,0.12)"
          : "0 4px 20px rgba(0,0,0,0.5)",
        cursor: onClick ? "pointer" : "default",
      }}
    >
      {children}
    </motion.div>
  );
}
