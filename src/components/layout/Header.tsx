"use client";
import { motion } from "framer-motion";
import { Sparkles, Bell, Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [notif, setNotif] = useState(true);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50 glass"
      style={{
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(212,175,55,0.15)",
        height: "64px",
      }}
    >
      <div className="flex items-center justify-between px-4 h-full max-w-lg mx-auto">
        {/* Logo */}
        <Link href="/">
          <motion.div
            className="flex items-center gap-2"
            whileTap={{ scale: 0.95 }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #D4AF37, #FFD700)",
              }}
            >
              <Sparkles size={16} className="text-black" />
            </div>
            <div>
              <div className="text-sm font-black tracking-tight leading-none gold-text">
                AI Studio
              </div>
              <div className="text-xs text-gray-600 leading-none">Premium</div>
            </div>
          </motion.div>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setNotif(false)}
            className="relative w-9 h-9 rounded-xl flex items-center justify-center"
            style={{
              background: "rgba(212,175,55,0.08)",
              border: "1px solid rgba(212,175,55,0.15)",
            }}
          >
            <Bell size={16} className="text-gray-400" />
            {notif && (
              <span
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                style={{ background: "#D4AF37" }}
              />
            )}
          </motion.button>

          <Link href="/settings">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background: "rgba(212,175,55,0.08)",
                border: "1px solid rgba(212,175,55,0.15)",
              }}
            >
              <Menu size={16} className="text-gray-400" />
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
