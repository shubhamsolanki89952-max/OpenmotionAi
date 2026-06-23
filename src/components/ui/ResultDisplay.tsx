"use client";
import { motion } from "framer-motion";
import { Download, Share2, Bookmark, RefreshCw } from "lucide-react";

interface ResultDisplayProps {
  type: "image" | "video";
  url?: string;
  loading?: boolean;
  progress?: number;
  onRegenerate?: () => void;
}

export default function ResultDisplay({
  type,
  url,
  loading = false,
  progress = 0,
  onRegenerate,
}: ResultDisplayProps) {
  if (loading) {
    return (
      <div
        className="rounded-2xl overflow-hidden aspect-square relative flex flex-col items-center justify-center gap-4"
        style={{
          background: "linear-gradient(145deg, #1a1a1a, #111)",
          border: "1px solid rgba(212,175,55,0.15)",
        }}
      >
        {/* Animated background */}
        <div className="absolute inset-0">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${60 + i * 30}px`,
                height: `${60 + i * 30}px`,
                border: "1px solid rgba(212,175,55,0.1)",
                left: "50%",
                top: "50%",
                translateX: "-50%",
                translateY: "-50%",
              }}
              animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
            />
          ))}
        </div>

        <div
          className="relative w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)" }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-8 h-8 rounded-full border-2 border-yellow-500 border-t-transparent"
          />
        </div>

        <div className="text-center z-10">
          <p className="text-sm font-semibold text-white mb-1">Generating...</p>
          <p className="text-xs text-gray-500">{Math.round(progress)}% complete</p>
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800">
          <motion.div
            className="h-full progress-bar"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
    );
  }

  if (!url) {
    return (
      <div
        className="rounded-2xl aspect-square flex flex-col items-center justify-center gap-3"
        style={{
          background: "linear-gradient(145deg, #1a1a1a, #111)",
          border: "2px dashed rgba(212,175,55,0.1)",
        }}
      >
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{ background: "rgba(212,175,55,0.05)" }}>
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-3xl">✨</span>
          </motion.div>
        </div>
        <p className="text-sm text-gray-600">Your creation will appear here</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-2xl overflow-hidden relative"
      style={{ border: "1px solid rgba(212,175,55,0.25)" }}
    >
      {type === "image" ? (
        <img src={url} alt="Generated" className="w-full aspect-square object-cover" />
      ) : (
        <video src={url} controls className="w-full aspect-video" autoPlay loop muted />
      )}

      {/* Action bar */}
      <div
        className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-4 py-3"
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85), transparent)" }}
      >
        <div className="flex items-center gap-2">
          {[
            { icon: Download, label: "Save" },
            { icon: Share2, label: "Share" },
            { icon: Bookmark, label: "Save" },
          ].map(({ icon: Icon, label }) => (
            <motion.button
              key={label}
              whileTap={{ scale: 0.85 }}
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.1)" }}
            >
              <Icon size={16} className="text-gray-300" />
            </motion.button>
          ))}
        </div>
        {onRegenerate && (
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onRegenerate}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold"
            style={{ background: "rgba(212,175,55,0.15)", color: "#D4AF37", border: "1px solid rgba(212,175,55,0.3)" }}
          >
            <RefreshCw size={13} />
            Redo
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
