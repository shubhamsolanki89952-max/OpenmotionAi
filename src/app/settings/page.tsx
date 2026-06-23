"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Settings,
  Key,
  Shield,
  Bell,
  HardDrive,
  Palette,
  Info,
  ChevronRight,
  CheckCircle2,
  Trash2,
  Download,
  Star,
  Eye,
  EyeOff,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Slider from "@/components/ui/Slider";

interface ToggleProps {
  value: boolean;
  onChange: (v: boolean) => void;
}

function Toggle({ value, onChange }: ToggleProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={() => onChange(!value)}
      className="relative w-12 h-6 rounded-full flex items-center px-0.5 transition-all"
      style={{
        background: value
          ? "linear-gradient(135deg,#D4AF37,#FFD700)"
          : "rgba(255,255,255,0.1)",
        justifyContent: value ? "flex-end" : "flex-start",
      }}
    >
      <motion.div
        layout
        className="w-5 h-5 rounded-full"
        style={{ background: value ? "#000" : "#555" }}
      />
    </motion.button>
  );
}

const QUALITY_OPTIONS = [
  { id: "draft", label: "Draft", description: "Fast, lower quality" },
  { id: "standard", label: "Standard", description: "Balanced speed & quality" },
  { id: "high", label: "High", description: "Better quality, slower" },
  { id: "ultra", label: "Ultra", description: "Best quality, slowest" },
];

const DEFAULT_MODELS = [
  { id: "sdxl", label: "Stable Diffusion XL" },
  { id: "flux", label: "FLUX.1 Pro" },
  { id: "dalle3", label: "DALL-E 3" },
];

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [quality, setQuality] = useState("standard");
  const [defaultModel, setDefaultModel] = useState("sdxl");
  const [autoSave, setAutoSave] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [safeMode, setSafeMode] = useState(true);
  const [watermark, setWatermark] = useState(false);
  const [maxQueue, setMaxQueue] = useState(3);
  const [storageUsed] = useState(2.4);
  const [storageMax] = useState(10);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="px-4 py-6 max-w-lg mx-auto space-y-5">
      <SectionHeader
        icon={Settings}
        title="Settings"
        subtitle="Configure your AI Studio"
      />

      {/* API Key */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <Key size={14} className="text-yellow-500" />
          <span className="text-sm font-bold text-gray-200">API Configuration</span>
        </div>
        <div className="space-y-3">
          <div className="relative">
            <input
              type={showKey ? "text" : "password"}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-••••••••••••••••••••••••"
              className="w-full px-3 pr-10 py-2.5 rounded-xl text-sm text-gray-300 placeholder-gray-700 outline-none"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(212,175,55,0.15)",
                caretColor: "#D4AF37",
              }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(212,175,55,0.5)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(212,175,55,0.15)")}
            />
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowKey(!showKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              {showKey
                ? <EyeOff size={15} className="text-gray-600" />
                : <Eye size={15} className="text-gray-600" />
              }
            </motion.button>
          </div>
          <p className="text-xs text-gray-700">
            Your API key is stored locally and never transmitted to our servers.
          </p>
        </div>
      </Card>

      {/* Generation Quality */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <Star size={14} className="text-yellow-500" />
          <span className="text-sm font-bold text-gray-200">Generation Quality</span>
        </div>
        <div className="space-y-2">
          {QUALITY_OPTIONS.map((q) => (
            <motion.button
              key={q.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => setQuality(q.id)}
              className="w-full flex items-center justify-between p-3 rounded-xl"
              style={{
                background: quality === q.id ? "rgba(212,175,55,0.1)" : "rgba(255,255,255,0.03)",
                border: quality === q.id ? "1px solid rgba(212,175,55,0.4)" : "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="text-left">
                <p className="text-sm font-semibold" style={{ color: quality === q.id ? "#D4AF37" : "#999" }}>
                  {q.label}
                </p>
                <p className="text-xs text-gray-600">{q.description}</p>
              </div>
              {quality === q.id && <CheckCircle2 size={16} className="text-yellow-500" />}
            </motion.button>
          ))}
        </div>
      </Card>

      {/* Default Model */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <Palette size={14} className="text-yellow-500" />
          <span className="text-sm font-bold text-gray-200">Default Image Model</span>
        </div>
        <div className="space-y-1.5">
          {DEFAULT_MODELS.map((m) => (
            <motion.button
              key={m.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => setDefaultModel(m.id)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl"
              style={{
                background: defaultModel === m.id ? "rgba(212,175,55,0.1)" : "rgba(255,255,255,0.03)",
                border: defaultModel === m.id ? "1px solid rgba(212,175,55,0.4)" : "1px solid rgba(255,255,255,0.06)",
                color: defaultModel === m.id ? "#D4AF37" : "#777",
              }}
            >
              <span className="text-sm font-medium">{m.label}</span>
              {defaultModel === m.id && <span className="w-2 h-2 rounded-full" style={{ background: "#D4AF37" }} />}
            </motion.button>
          ))}
        </div>
      </Card>

      {/* Queue */}
      <Card>
        <Slider
          label="Max Queue Size"
          value={maxQueue}
          min={1}
          max={10}
          step={1}
          onChange={setMaxQueue}
          description="Maximum concurrent generation jobs"
        />
      </Card>

      {/* Toggles */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Shield size={14} className="text-yellow-500" />
          <span className="text-sm font-bold text-gray-200">Preferences</span>
        </div>
        <div className="space-y-4">
          {[
            { label: "Auto-Save Creations", desc: "Automatically save to gallery", value: autoSave, onChange: setAutoSave },
            { label: "Notifications", desc: "Generation complete alerts", value: notifications, onChange: setNotifications },
            { label: "Safe Mode", desc: "Filter inappropriate content", value: safeMode, onChange: setSafeMode },
            { label: "Add Watermark", desc: "Watermark on generated media", value: watermark, onChange: setWatermark },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-300">{item.label}</p>
                <p className="text-xs text-gray-600 mt-0.5">{item.desc}</p>
              </div>
              <Toggle value={item.value} onChange={item.onChange} />
            </div>
          ))}
        </div>
      </Card>

      {/* Storage */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <HardDrive size={14} className="text-yellow-500" />
          <span className="text-sm font-bold text-gray-200">Storage</span>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Used</span>
            <span className="text-gray-300 font-medium">{storageUsed}GB / {storageMax}GB</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: "#1a1a1a" }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(storageUsed / storageMax) * 100}%` }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg,#D4AF37,#FFD700)" }}
            />
          </div>
          <div className="flex gap-2 mt-3">
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="flex-1 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#777" }}
            >
              <Download size={12} />
              Export All
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="flex-1 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5"
              style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)", color: "#f87171" }}
            >
              <Trash2 size={12} />
              Clear Cache
            </motion.button>
          </div>
        </div>
      </Card>

      {/* About */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <Info size={14} className="text-yellow-500" />
          <span className="text-sm font-bold text-gray-200">About</span>
        </div>
        <div className="space-y-2.5">
          {[
            { label: "Version", value: "1.0.0" },
            { label: "Build", value: "2024.06.23" },
            { label: "Edition", value: "Premium" },
          ].map((item) => (
            <div key={item.label} className="flex justify-between">
              <span className="text-sm text-gray-500">{item.label}</span>
              <span className="text-sm text-gray-300 font-medium">{item.value}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          {["Privacy Policy", "Terms of Use", "Help"].map((link) => (
            <motion.button
              key={link}
              whileTap={{ scale: 0.95 }}
              className="flex-1 py-2 rounded-xl text-xs font-medium flex items-center justify-center gap-1"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", color: "#666" }}
            >
              {link}
              <ChevronRight size={10} />
            </motion.button>
          ))}
        </div>
      </Card>

      {/* Save button */}
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={handleSave}
        className="w-full py-4 rounded-2xl font-bold text-base mb-2"
        style={{
          background: saved
            ? "rgba(34,197,94,0.2)"
            : "linear-gradient(135deg,#D4AF37,#FFD700)",
          color: saved ? "#22c55e" : "#000",
          border: saved ? "1px solid rgba(34,197,94,0.4)" : "none",
        }}
      >
        <AnimatePresence mode="wait">
          {saved ? (
            <motion.span
              key="saved"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center gap-2"
            >
              <CheckCircle2 size={18} />
              Settings Saved!
            </motion.span>
          ) : (
            <motion.span key="save" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              Save Settings
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
