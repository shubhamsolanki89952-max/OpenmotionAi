"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, Play, RotateCcw, Info } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Slider from "@/components/ui/Slider";
import Card from "@/components/ui/Card";
import { MOTION_CONTROLS } from "@/lib/constants";

const CATEGORY_LABELS: Record<string, string> = {
  zoom: "Zoom",
  pan: "Pan",
  tilt: "Tilt",
  dolly: "Dolly",
  orbit: "Orbit",
  handheld: "Handheld",
};

const CATEGORY_ICONS: Record<string, string> = {
  zoom: "🔍",
  pan: "↔️",
  tilt: "↕️",
  dolly: "🎥",
  orbit: "🔄",
  handheld: "🤝",
};

const CATEGORY_COLORS: Record<string, string> = {
  zoom: "#FFD700",
  pan: "#D4AF37",
  tilt: "#B8860B",
  dolly: "#FFD700",
  orbit: "#D4AF37",
  handheld: "#B8860B",
};

export default function MotionControlPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [intensities, setIntensities] = useState<Record<string, number>>(
    Object.fromEntries(MOTION_CONTROLS.map((m) => [m.id, 50]))
  );
  const [easing, setEasing] = useState<"linear" | "ease-in" | "ease-out" | "bounce">("ease-out");
  const [previewing, setPreviewing] = useState<string | null>(null);
  const [showInfo, setShowInfo] = useState<string | null>(null);

  const categories = [...new Set(MOTION_CONTROLS.map((m) => m.category))];

  const handlePreview = (id: string) => {
    setPreviewing(id);
    setTimeout(() => setPreviewing(null), 2000);
  };

  return (
    <div className="px-4 py-6 max-w-lg mx-auto space-y-5">
      <SectionHeader
        icon={SlidersHorizontal}
        title="Motion Control"
        subtitle="Configure camera movements for your videos"
      />

      {/* Visual preview */}
      <Card glow={!!selected}>
        <div
          className="aspect-video rounded-xl relative overflow-hidden flex items-center justify-center"
          style={{ background: "linear-gradient(135deg,#0a0a0a,#1a1a0a)" }}
        >
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-10">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="absolute border-yellow-500"
                style={{
                  left: `${25 * (i + 1)}%`,
                  top: 0,
                  bottom: 0,
                  borderLeftWidth: 1,
                }}
              />
            ))}
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="absolute border-yellow-500"
                style={{
                  top: `${33 * (i + 1)}%`,
                  left: 0,
                  right: 0,
                  borderTopWidth: 1,
                }}
              />
            ))}
          </div>

          {/* Camera icon */}
          {selected ? (
            <motion.div
              key={previewing || selected}
              animate={previewing ? {
                x: selected.includes("pan-left") ? -30 : selected.includes("pan-right") ? 30 :
                   selected.includes("dolly-in") || selected.includes("zoom-in") ? [0, -5, -10] :
                   selected.includes("dolly-out") || selected.includes("zoom-out") ? [0, 5, 10] :
                   selected.includes("tilt-up") ? [0, -5, -10] :
                   selected.includes("tilt-down") ? [0, 5, 10] :
                   selected.includes("orbit") ? [0, 20, 0, -20, 0] : [0, 3, -3, 3, -3, 0],
                y: selected.includes("tilt-up") ? -20 : selected.includes("tilt-down") ? 20 : 0,
                scale: selected.includes("zoom-in") || selected.includes("dolly-in") ? 1.3 :
                       selected.includes("zoom-out") || selected.includes("dolly-out") ? 0.7 : 1,
                rotate: selected.includes("orbit") ? [0, 15, 0, -15, 0] : 0,
              } : {}}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              className="text-center"
            >
              <div className="text-5xl mb-2">🎥</div>
              <div className="text-xs text-yellow-400 font-medium">
                {MOTION_CONTROLS.find((m) => m.id === selected)?.label}
              </div>
            </motion.div>
          ) : (
            <div className="text-center opacity-40">
              <div className="text-4xl mb-2">🎥</div>
              <p className="text-xs text-gray-600">Select a motion type below</p>
            </div>
          )}

          {previewing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute top-2 right-2 px-2 py-1 rounded-lg text-xs font-bold"
              style={{ background: "rgba(212,175,55,0.9)", color: "#000" }}
            >
              PREVIEW
            </motion.div>
          )}
        </div>
      </Card>

      {/* Motion grid by category */}
      {categories.map((cat) => {
        const items = MOTION_CONTROLS.filter((m) => m.category === cat);
        return (
          <Card key={cat}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">{CATEGORY_ICONS[cat]}</span>
              <h3 className="text-sm font-bold text-gray-300">{CATEGORY_LABELS[cat]}</h3>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {items.map((mc) => {
                const isSelected = selected === mc.id;
                return (
                  <div key={mc.id}>
                    <div className="relative">
                      <motion.div
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setSelected(isSelected ? null : mc.id);
                          setShowInfo(null);
                        }}
                        className="w-full p-3 rounded-xl text-left relative overflow-hidden cursor-pointer"
                        style={{
                          background: isSelected ? `rgba(${CATEGORY_COLORS[cat] === "#FFD700" ? "255,215,0" : "212,175,55"},0.12)` : "rgba(255,255,255,0.03)",
                          border: isSelected ? `1px solid ${CATEGORY_COLORS[cat]}55` : "1px solid rgba(255,255,255,0.06)",
                        }}
                      >
                        {isSelected && (
                          <motion.div
                            className="absolute inset-0 opacity-5"
                            style={{ background: CATEGORY_COLORS[cat] }}
                            animate={{ opacity: [0.05, 0.12, 0.05] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          />
                        )}
                        <div className="flex items-start justify-between mb-1.5 relative z-10">
                          <span
                            className="text-xs font-bold"
                            style={{ color: isSelected ? CATEGORY_COLORS[cat] : "#666" }}
                          >
                            {mc.label}
                          </span>
                          <div
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowInfo(showInfo === mc.id ? null : mc.id);
                            }}
                            className="w-5 h-5 rounded-full flex items-center justify-center cursor-pointer"
                            style={{ background: "rgba(255,255,255,0.07)" }}
                          >
                            <Info size={10} className="text-gray-500" />
                          </div>
                        </div>
                        <AnimatePresence>
                          {showInfo === mc.id && (
                            <motion.p
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="text-xs text-gray-600 leading-tight relative z-10"
                            >
                              {mc.description}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </div>

                    {/* Inline controls when selected */}
                    <AnimatePresence>
                      {isSelected && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden mt-2 px-1"
                        >
                          <Slider
                            label="Intensity"
                            value={intensities[mc.id]}
                            min={0}
                            max={100}
                            step={5}
                            onChange={(v) => setIntensities((prev) => ({ ...prev, [mc.id]: v }))}
                            unit="%"
                          />
                          <motion.button
                            whileTap={{ scale: 0.93 }}
                            onClick={() => handlePreview(mc.id)}
                            className="mt-2 w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
                            style={{
                              background: "linear-gradient(135deg,#D4AF37,#FFD700)",
                              color: "#000",
                            }}
                          >
                            <Play size={11} />
                            Preview
                          </motion.button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Card>
        );
      })}

      {/* Easing */}
      <Card>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Easing Curve
        </p>
        <div className="grid grid-cols-2 gap-2">
          {(["linear", "ease-in", "ease-out", "bounce"] as const).map((e) => (
            <motion.button
              key={e}
              whileTap={{ scale: 0.93 }}
              onClick={() => setEasing(e)}
              className="py-2.5 rounded-xl text-xs font-semibold capitalize"
              style={{
                background: easing === e ? "linear-gradient(135deg,#D4AF37,#FFD700)" : "rgba(255,255,255,0.04)",
                color: easing === e ? "#000" : "#666",
                border: easing === e ? "1px solid transparent" : "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {e}
            </motion.button>
          ))}
        </div>
      </Card>

      {/* Reset */}
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={() => {
          setSelected(null);
          setIntensities(Object.fromEntries(MOTION_CONTROLS.map((m) => [m.id, 50])));
          setEasing("ease-out");
        }}
        className="w-full py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          color: "#777",
        }}
      >
        <RotateCcw size={15} />
        Reset All
      </motion.button>
    </div>
  );
}
