"use client";
import { motion } from "framer-motion";

interface SelectPillProps<T extends string> {
  options: { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  label?: string;
}

export default function SelectPill<T extends string>({
  options,
  value,
  onChange,
  label,
}: SelectPillProps<T>) {
  return (
    <div className="space-y-2">
      {label && (
        <span className="text-sm font-semibold text-gray-300">{label}</span>
      )}
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = opt.id === value;
          return (
            <motion.button
              key={opt.id}
              whileTap={{ scale: 0.93 }}
              onClick={() => onChange(opt.id)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
              style={{
                background: active
                  ? "linear-gradient(135deg, #D4AF37, #FFD700)"
                  : "rgba(255,255,255,0.04)",
                color: active ? "#000" : "#666",
                border: active
                  ? "1px solid transparent"
                  : "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {opt.label}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
