"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import { clsx } from "clsx";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "gold" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  fullWidth?: boolean;
}

export default function Button({
  children,
  onClick,
  variant = "gold",
  size = "md",
  disabled = false,
  loading = false,
  className,
  type = "button",
  fullWidth = false,
}: ButtonProps) {
  const base =
    "relative inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all select-none";

  const variants = {
    gold: "text-black",
    outline: "text-yellow-400",
    ghost: "text-gray-300",
    danger: "text-white",
  };

  const sizes = {
    sm: "px-3 py-2 text-xs",
    md: "px-5 py-3 text-sm",
    lg: "px-6 py-4 text-base",
  };

  const getStyle = () => {
    if (disabled || loading) {
      return { background: "#2A2A2A", color: "#555", cursor: "not-allowed" };
    }
    switch (variant) {
      case "gold":
        return {
          background: "linear-gradient(135deg, #D4AF37 0%, #FFD700 50%, #B8860B 100%)",
        };
      case "outline":
        return {
          background: "rgba(212,175,55,0.08)",
          border: "1px solid rgba(212,175,55,0.35)",
        };
      case "ghost":
        return {
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
        };
      case "danger":
        return {
          background: "rgba(239,68,68,0.15)",
          border: "1px solid rgba(239,68,68,0.4)",
          color: "#f87171",
        };
    }
  };

  return (
    <motion.button
      type={type}
      whileTap={disabled || loading ? {} : { scale: 0.96 }}
      whileHover={disabled || loading ? {} : { opacity: 0.9 }}
      onClick={disabled || loading ? undefined : onClick}
      className={clsx(
        base,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className
      )}
      style={getStyle()}
    >
      {loading && (
        <span
          className="w-4 h-4 rounded-full border-2 border-current border-t-transparent spin"
          style={{ borderTopColor: "transparent" }}
        />
      )}
      {children}
    </motion.button>
  );
}
