"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ImageIcon,
  Film,
  Video,
  Repeat2,
  SlidersHorizontal,
  Scan,
  LayoutGrid,
  Settings,
  Sparkles,
  Zap,
  ChevronRight,
} from "lucide-react";

const features = [
  {
    icon: ImageIcon,
    label: "Text to Image",
    description: "Generate stunning visuals from text",
    path: "/text-to-image",
    gradient: "from-amber-500/20 to-yellow-600/10",
    iconColor: "text-yellow-400",
  },
  {
    icon: Repeat2,
    label: "Image to Image",
    description: "Transform existing images with AI",
    path: "/image-to-image",
    gradient: "from-amber-600/20 to-orange-700/10",
    iconColor: "text-amber-400",
  },
  {
    icon: Video,
    label: "Text to Video",
    description: "Bring words to life in motion",
    path: "/text-to-video",
    gradient: "from-yellow-500/20 to-amber-600/10",
    iconColor: "text-yellow-300",
  },
  {
    icon: Film,
    label: "Image to Video",
    description: "Animate any still image",
    path: "/image-to-video",
    gradient: "from-orange-500/20 to-amber-600/10",
    iconColor: "text-orange-400",
  },
  {
    icon: SlidersHorizontal,
    label: "Motion Control",
    description: "Precision camera movement tools",
    path: "/motion-control",
    gradient: "from-amber-400/20 to-yellow-500/10",
    iconColor: "text-amber-300",
  },
  {
    icon: Scan,
    label: "Face Lock",
    description: "AI-powered face tracking system",
    path: "/face-lock",
    gradient: "from-yellow-600/20 to-amber-700/10",
    iconColor: "text-yellow-500",
  },
  {
    icon: LayoutGrid,
    label: "Gallery",
    description: "Browse your creations",
    path: "/gallery",
    gradient: "from-amber-500/20 to-yellow-600/10",
    iconColor: "text-amber-400",
  },
  {
    icon: Settings,
    label: "Settings",
    description: "Configure your studio",
    path: "/settings",
    gradient: "from-yellow-500/20 to-amber-500/10",
    iconColor: "text-yellow-400",
  },
];

const stats = [
  { label: "Models", value: "12+" },
  { label: "Styles", value: "50+" },
  { label: "Resolutions", value: "4K" },
  { label: "FPS", value: "60" },
];

export default function HomePage() {
  return (
    <div className="px-4 py-6 max-w-lg mx-auto">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <motion.div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4"
          style={{
            background: "rgba(212,175,55,0.1)",
            border: "1px solid rgba(212,175,55,0.3)",
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Sparkles size={12} className="text-yellow-400" />
          <span className="text-xs text-yellow-400 font-medium tracking-wider uppercase">
            Premium AI Studio
          </span>
        </motion.div>

        <h1 className="text-4xl font-black mb-3 leading-tight">
          <span className="gold-text">Create.</span>
          <br />
          <span className="text-white">Generate.</span>
          <br />
          <span className="gold-text">Inspire.</span>
        </h1>
        <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
          Professional AI-powered creative suite for images, videos, and motion graphics.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-4 gap-2 mb-8"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="text-center p-3 rounded-xl"
            style={{
              background: "linear-gradient(145deg, #1a1a1a, #111)",
              border: "1px solid rgba(212,175,55,0.15)",
            }}
          >
            <div className="text-lg font-black gold-text">{stat.value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex gap-3 mb-6"
      >
        <Link href="/text-to-image" className="flex-1">
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
            style={{
              background: "linear-gradient(135deg, #D4AF37 0%, #FFD700 50%, #B8860B 100%)",
              color: "#000",
            }}
          >
            <Zap size={16} />
            Start Creating
          </motion.button>
        </Link>
        <Link href="/gallery">
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="px-5 py-3.5 rounded-xl font-bold text-sm flex items-center gap-2"
            style={{
              background: "rgba(212,175,55,0.1)",
              border: "1px solid rgba(212,175,55,0.3)",
              color: "#D4AF37",
            }}
          >
            <LayoutGrid size={16} />
          </motion.button>
        </Link>
      </motion.div>

      {/* Feature Grid */}
      <div className="mb-4">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Studio Features
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i + 0.4 }}
              >
                <Link href={feature.path}>
                  <motion.div
                    whileTap={{ scale: 0.96 }}
                    className={`relative p-4 rounded-2xl overflow-hidden cursor-pointer group`}
                    style={{
                      background: "linear-gradient(145deg, #1a1a1a, #111)",
                      border: "1px solid rgba(212,175,55,0.1)",
                    }}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-50`}
                    />
                    <div className="relative z-10">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                        style={{ background: "rgba(0,0,0,0.4)" }}
                      >
                        <Icon size={20} className={feature.iconColor} />
                      </div>
                      <div className="font-semibold text-sm text-white mb-1">
                        {feature.label}
                      </div>
                      <div className="text-xs text-gray-500 leading-tight">
                        {feature.description}
                      </div>
                      <div className="mt-2 flex items-center">
                        <ChevronRight
                          size={14}
                          style={{ color: "#D4AF37" }}
                          className="opacity-60 group-hover:opacity-100 transition-opacity"
                        />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="text-center pt-4"
      >
        <p className="text-xs text-gray-600">
          AI Studio v1.0 · Premium Edition
        </p>
      </motion.div>
    </div>
  );
}
