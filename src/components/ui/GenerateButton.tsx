"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Wand2, Loader2, CheckCircle } from "lucide-react";

interface GenerateButtonProps {
  onClick: () => void;
  loading?: boolean;
  done?: boolean;
  label?: string;
  disabled?: boolean;
}

export default function GenerateButton({
  onClick,
  loading = false,
  done = false,
  label = "Generate",
  disabled = false,
}: GenerateButtonProps) {
  return (
    <motion.button
      whileTap={disabled || loading ? {} : { scale: 0.97 }}
      onClick={disabled || loading ? undefined : onClick}
      className="relative w-full py-4 rounded-2xl font-bold text-base overflow-hidden"
      style={{
        background:
          disabled || loading
            ? "rgba(212,175,55,0.2)"
            : "linear-gradient(135deg, #D4AF37 0%, #FFD700 60%, #B8860B 100%)",
        color: disabled || loading ? "rgba(212,175,55,0.4)" : "#000",
        cursor: disabled || loading ? "not-allowed" : "pointer",
      }}
    >
      {/* shimmer effect when idle */}
      {!loading && !done && !disabled && (
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)",
            backgroundSize: "200% 100%",
          }}
          animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
        />
      )}

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-center gap-2"
          >
            <Loader2 size={18} className="animate-spin" />
            Generating...
          </motion.div>
        ) : done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-center gap-2"
          >
            <CheckCircle size={18} />
            Complete!
          </motion.div>
        ) : (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex items-center justify-center gap-2"
          >
            <Wand2 size={18} />
            {label}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
