"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ImageIcon,
  Repeat2,
  Video,
  Film,
  LayoutGrid,
  Home,
} from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: ImageIcon, label: "T→I", path: "/text-to-image" },
  { icon: Video, label: "T→V", path: "/text-to-video" },
  { icon: Film, label: "I→V", path: "/image-to-video" },
  { icon: LayoutGrid, label: "Gallery", path: "/gallery" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <motion.nav
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.4 }}
      className="fixed bottom-0 left-0 right-0 z-50 safe-bottom"
      style={{
        background: "rgba(0,0,0,0.9)",
        backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(212,175,55,0.15)",
      }}
    >
      <div className="flex items-center justify-around px-2 py-2 max-w-lg mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;
          return (
            <Link key={item.path} href={item.path} className="flex-1">
              <motion.div
                whileTap={{ scale: 0.85 }}
                className="flex flex-col items-center gap-1 py-2 px-1 rounded-xl relative"
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: "rgba(212,175,55,0.1)",
                      border: "1px solid rgba(212,175,55,0.25)",
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon
                  size={20}
                  className={
                    isActive ? "text-yellow-400 relative z-10" : "text-gray-600 relative z-10"
                  }
                />
                <span
                  className={`text-xs font-medium relative z-10 ${
                    isActive ? "text-yellow-400" : "text-gray-600"
                  }`}
                >
                  {item.label}
                </span>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
