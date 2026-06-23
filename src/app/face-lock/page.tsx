"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Scan, AlertCircle, CheckCircle2, Eye, EyeOff, Zap } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Slider from "@/components/ui/Slider";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

const TRACKING_MODES = [
  { id: "single", label: "Single Face", description: "Lock onto one primary face" },
  { id: "multiple", label: "Multi-Face", description: "Track multiple faces simultaneously" },
];

const LOCK_MODES = [
  { id: "center", label: "Center Lock", icon: "⊙" },
  { id: "rule-thirds", label: "Rule of Thirds", icon: "⊞" },
  { id: "dynamic", label: "Dynamic Track", icon: "◎" },
  { id: "close-up", label: "Close-up", icon: "🔍" },
];

export default function FaceLockPage() {
  const [enabled, setEnabled] = useState(false);
  const [trackingMode, setTrackingMode] = useState("single");
  const [lockMode, setLockMode] = useState("center");
  const [sensitivity, setSensitivity] = useState(70);
  const [lockStrength, setLockStrength] = useState(80);
  const [smoothing, setSmoothing] = useState(60);
  const [confidence, setConfidence] = useState(85);
  const [detecting, setDetecting] = useState(false);
  const [faceCount, setFaceCount] = useState(0);
  const [showFaceOverlay, setShowFaceOverlay] = useState(true);

  useEffect(() => {
    if (!enabled) return;

    setDetecting(true);
    const timer = setTimeout(() => {
      setDetecting(false);
      setFaceCount(trackingMode === "single" ? 1 : Math.floor(Math.random() * 3) + 1);
    }, 1500);

    return () => clearTimeout(timer);
  }, [enabled, trackingMode]);

  return (
    <div className="px-4 py-6 max-w-lg mx-auto space-y-5">
      <SectionHeader
        icon={Scan}
        title="Face Lock"
        subtitle="AI-powered face tracking & stabilization"
      />

      {/* Camera preview simulation */}
      <Card glow={enabled}>
        <div
          className="aspect-video rounded-xl relative overflow-hidden flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #050505, #0f0f0f)" }}
        >
          {/* Simulated camera noise */}
          <div className="absolute inset-0 opacity-5"
            style={{ background: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")" }}
          />

          {/* Grid overlay */}
          {showFaceOverlay && (
            <div className="absolute inset-0 opacity-20">
              <div className="w-full h-full" style={{
                backgroundImage: "linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)",
                backgroundSize: "33.33% 33.33%"
              }} />
            </div>
          )}

          {/* Face detection boxes */}
          {enabled && !detecting && faceCount > 0 && showFaceOverlay && (
            <>
              {[...Array(faceCount)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 1.3 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute"
                  style={{
                    top: `${20 + i * 15}%`,
                    left: `${25 + i * 20}%`,
                    width: "25%",
                    height: "40%",
                  }}
                >
                  {/* Corner brackets */}
                  {[
                    { top: 0, left: 0, borderTop: "2px solid #D4AF37", borderLeft: "2px solid #D4AF37", width: 14, height: 14 },
                    { top: 0, right: 0, borderTop: "2px solid #D4AF37", borderRight: "2px solid #D4AF37", width: 14, height: 14 },
                    { bottom: 0, left: 0, borderBottom: "2px solid #D4AF37", borderLeft: "2px solid #D4AF37", width: 14, height: 14 },
                    { bottom: 0, right: 0, borderBottom: "2px solid #D4AF37", borderRight: "2px solid #D4AF37", width: 14, height: 14 },
                  ].map((style, j) => (
                    <div key={j} className="absolute" style={{ ...style, position: "absolute" }} />
                  ))}

                  {/* Center cross */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div style={{ position: "relative", width: 20, height: 20 }}>
                      <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, background: "rgba(212,175,55,0.6)" }} />
                      <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: "rgba(212,175,55,0.6)" }} />
                    </div>
                  </div>

                  {/* Label */}
                  <div
                    className="absolute -top-5 left-0 px-1.5 py-0.5 rounded text-xs font-bold"
                    style={{ background: "rgba(212,175,55,0.9)", color: "#000", fontSize: "9px" }}
                  >
                    FACE {i + 1} · {confidence}%
                  </div>

                  {/* Scan animation */}
                  <motion.div
                    className="absolute left-0 right-0 h-px opacity-60"
                    style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }}
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                </motion.div>
              ))}
            </>
          )}

          {/* Status overlay */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  background: enabled ? "#22c55e" : "#ef4444",
                  boxShadow: enabled ? "0 0 6px #22c55e" : "0 0 6px #ef4444",
                }}
              />
              <span className="text-xs text-gray-400 font-medium">
                {enabled
                  ? detecting
                    ? "Scanning..."
                    : faceCount > 0
                    ? `${faceCount} face${faceCount > 1 ? "s" : ""} locked`
                    : "No face detected"
                  : "Inactive"}
              </span>
            </div>
            {enabled && !detecting && faceCount > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-1 px-2 py-0.5 rounded-lg"
                style={{ background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)" }}
              >
                <CheckCircle2 size={10} className="text-green-400" />
                <span className="text-xs text-green-400 font-medium">Tracking</span>
              </motion.div>
            )}
          </div>

          {/* Detecting animation */}
          {detecting && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="text-center">
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-4xl mb-2"
                >
                  👁️
                </motion.div>
                <p className="text-xs text-yellow-400">Scanning for faces...</p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Overlay toggle */}
        <div className="flex items-center justify-between mt-3 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <span className="text-xs text-gray-500">Face overlay</span>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowFaceOverlay(!showFaceOverlay)}
          >
            {showFaceOverlay
              ? <Eye size={16} className="text-yellow-500" />
              : <EyeOff size={16} className="text-gray-600" />
            }
          </motion.button>
        </div>
      </Card>

      {/* Master toggle */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-white">Face Lock System</p>
            <p className="text-xs text-gray-500 mt-0.5">
              {enabled ? "Active — tracking enabled" : "Disabled — tap to activate"}
            </p>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              setEnabled(!enabled);
              if (!enabled) {
                setFaceCount(0);
              }
            }}
            className="relative w-14 h-7 rounded-full transition-all flex items-center px-1"
            style={{
              background: enabled
                ? "linear-gradient(135deg,#D4AF37,#FFD700)"
                : "rgba(255,255,255,0.1)",
              justifyContent: enabled ? "flex-end" : "flex-start",
            }}
          >
            <motion.div
              layout
              className="w-5 h-5 rounded-full"
              style={{ background: enabled ? "#000" : "#555" }}
            />
          </motion.button>
        </div>
      </Card>

      {/* Tracking Mode */}
      <Card>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Tracking Mode
        </p>
        <div className="space-y-2">
          {TRACKING_MODES.map((mode) => (
            <motion.button
              key={mode.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => setTrackingMode(mode.id)}
              className="w-full flex items-center justify-between p-3 rounded-xl"
              style={{
                background: trackingMode === mode.id ? "rgba(212,175,55,0.1)" : "rgba(255,255,255,0.03)",
                border: trackingMode === mode.id ? "1px solid rgba(212,175,55,0.4)" : "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="text-left">
                <p className="text-sm font-semibold" style={{ color: trackingMode === mode.id ? "#D4AF37" : "#999" }}>
                  {mode.label}
                </p>
                <p className="text-xs text-gray-600 mt-0.5">{mode.description}</p>
              </div>
              {trackingMode === mode.id && (
                <CheckCircle2 size={18} className="text-yellow-500 flex-shrink-0" />
              )}
            </motion.button>
          ))}
        </div>
      </Card>

      {/* Lock Mode */}
      <Card>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Lock Position
        </p>
        <div className="grid grid-cols-2 gap-2">
          {LOCK_MODES.map((mode) => (
            <motion.button
              key={mode.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLockMode(mode.id)}
              className="py-3 px-2 rounded-xl text-center"
              style={{
                background: lockMode === mode.id ? "rgba(212,175,55,0.12)" : "rgba(255,255,255,0.03)",
                border: lockMode === mode.id ? "1px solid rgba(212,175,55,0.4)" : "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="text-lg mb-1">{mode.icon}</div>
              <p className="text-xs font-medium" style={{ color: lockMode === mode.id ? "#D4AF37" : "#666" }}>
                {mode.label}
              </p>
            </motion.button>
          ))}
        </div>
      </Card>

      {/* Sliders */}
      <Card>
        <div className="space-y-5">
          <Slider
            label="Detection Sensitivity"
            value={sensitivity}
            min={10}
            max={100}
            step={5}
            onChange={setSensitivity}
            unit="%"
            description="Higher = detects smaller/distant faces"
          />
          <Slider
            label="Lock Strength"
            value={lockStrength}
            min={0}
            max={100}
            step={5}
            onChange={setLockStrength}
            unit="%"
            description="How tightly camera follows the face"
          />
          <Slider
            label="Motion Smoothing"
            value={smoothing}
            min={0}
            max={100}
            step={5}
            onChange={setSmoothing}
            unit="%"
            description="Reduces jitter in tracked movement"
          />
          <Slider
            label="Confidence Threshold"
            value={confidence}
            min={50}
            max={99}
            step={1}
            onChange={setConfidence}
            unit="%"
            description="Minimum confidence to trigger lock"
          />
        </div>
      </Card>

      {/* Quick calibrate */}
      <Button
        variant="gold"
        fullWidth
        onClick={() => {
          if (!enabled) setEnabled(true);
          setDetecting(true);
          setTimeout(() => {
            setDetecting(false);
            setFaceCount(1);
          }, 2000);
        }}
      >
        <Zap size={16} />
        Calibrate & Lock
      </Button>

      {/* Warning */}
      <div
        className="flex items-start gap-2.5 p-3 rounded-xl"
        style={{ background: "rgba(234,179,8,0.05)", border: "1px solid rgba(234,179,8,0.15)" }}
      >
        <AlertCircle size={15} className="text-yellow-600 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-gray-600 leading-relaxed">
          Face Lock uses on-device AI processing. Ensure good lighting conditions for optimal tracking accuracy.
        </p>
      </div>
    </div>
  );
}
