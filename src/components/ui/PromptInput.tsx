"use client";
import { motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  maxLength?: number;
  rows?: number;
}

export default function PromptInput({
  value,
  onChange,
  placeholder = "Describe your vision...",
  label = "Prompt",
  maxLength = 1000,
  rows = 4,
}: PromptInputProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-gray-300 flex items-center gap-1.5">
          <Sparkles size={13} className="text-yellow-500" />
          {label}
        </label>
        <span className="text-xs text-gray-600">
          {value.length}/{maxLength}
        </span>
      </div>
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          maxLength={maxLength}
          className="w-full rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-600 outline-none transition-all leading-relaxed"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(212,175,55,0.15)",
            caretColor: "#D4AF37",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "rgba(212,175,55,0.5)";
            e.target.style.boxShadow = "0 0 15px rgba(212,175,55,0.08)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "rgba(212,175,55,0.15)";
            e.target.style.boxShadow = "none";
          }}
        />
        {value && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileTap={{ scale: 0.85 }}
            onClick={() => onChange("")}
            className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <X size={12} className="text-gray-500" />
          </motion.button>
        )}
      </div>
    </div>
  );
}
