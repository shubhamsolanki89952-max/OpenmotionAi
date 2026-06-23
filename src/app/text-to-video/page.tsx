"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Video, ChevronDown, ChevronUp, Shuffle } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import PromptInput from "@/components/ui/PromptInput";
import Slider from "@/components/ui/Slider";
import GenerateButton from "@/components/ui/GenerateButton";
import ResultDisplay from "@/components/ui/ResultDisplay";
import Card from "@/components/ui/Card";
import { VIDEO_MODELS, MOTION_CONTROLS } from "@/lib/constants";

const SAMPLE_PROMPTS = [
  "A golden dragon flying over a dark city, cinematic camera pan",
  "Abstract liquid gold flowing in slow motion through black void",
  "Time-lapse of a black rose blooming with golden petals, bokeh background",
  "A lone figure walking through a cyberpunk street at night with golden neon lights",
];

const DURATIONS = [
  { id: "3", label: "3s" },
  { id: "5", label: "5s" },
  { id: "8", label: "8s" },
  { id: "10", label: "10s" },
];

const FPS_OPTIONS = [
  { id: "24", label: "24fps" },
  { id: "30", label: "30fps" },
  { id: "60", label: "60fps" },
];

export default function TextToVideoPage() {
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState(VIDEO_MODELS[0].id);
  const [duration, setDuration] = useState("5");
  const [fps, setFps] = useState("24");
  const [motionStrength, setMotionStrength] = useState(50);
  const [selectedMotion, setSelectedMotion] = useState<string[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [resultUrl, setResultUrl] = useState<string | undefined>();
  const [done, setDone] = useState(false);

  const toggleMotion = (id: string) => {
    setSelectedMotion((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setDone(false);
    setResultUrl(undefined);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setLoading(false);
          setDone(true);
          setResultUrl("https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4");
          setTimeout(() => setDone(false), 2000);
          return 100;
        }
        return p + Math.random() * 5;
      });
    }, 400);
  };

  return (
    <div className="px-4 py-6 max-w-lg mx-auto space-y-5">
      <SectionHeader
        icon={Video}
        title="Text to Video"
        subtitle="Bring words to life with AI motion"
      />

      {/* Result */}
      <ResultDisplay
        type="video"
        url={resultUrl}
        loading={loading}
        progress={progress}
        onRegenerate={handleGenerate}
      />

      {/* Prompt */}
      <Card>
        <div className="flex items-start gap-2">
          <div className="flex-1">
            <PromptInput
              value={prompt}
              onChange={setPrompt}
              placeholder="A cinematic shot of golden waves crashing on a dark shore..."
              rows={3}
            />
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setPrompt(SAMPLE_PROMPTS[Math.floor(Math.random() * SAMPLE_PROMPTS.length)])}
            className="mt-6 w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.2)" }}
          >
            <Shuffle size={16} className="text-yellow-500" />
          </motion.button>
        </div>
      </Card>

      {/* Duration & FPS */}
      <Card>
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Duration</p>
            <div className="grid grid-cols-4 gap-2">
              {DURATIONS.map((d) => (
                <motion.button
                  key={d.id}
                  whileTap={{ scale: 0.93 }}
                  onClick={() => setDuration(d.id)}
                  className="py-2 rounded-xl text-sm font-semibold"
                  style={{
                    background: duration === d.id ? "linear-gradient(135deg,#D4AF37,#FFD700)" : "rgba(255,255,255,0.04)",
                    color: duration === d.id ? "#000" : "#666",
                    border: duration === d.id ? "1px solid transparent" : "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  {d.label}
                </motion.button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Frame Rate</p>
            <div className="grid grid-cols-3 gap-2">
              {FPS_OPTIONS.map((f) => (
                <motion.button
                  key={f.id}
                  whileTap={{ scale: 0.93 }}
                  onClick={() => setFps(f.id)}
                  className="py-2 rounded-xl text-sm font-semibold"
                  style={{
                    background: fps === f.id ? "linear-gradient(135deg,#D4AF37,#FFD700)" : "rgba(255,255,255,0.04)",
                    color: fps === f.id ? "#000" : "#666",
                    border: fps === f.id ? "1px solid transparent" : "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  {f.label}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Motion Controls */}
      <Card>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Motion Controls
        </p>
        <div className="grid grid-cols-2 gap-2">
          {MOTION_CONTROLS.map((mc) => {
            const active = selectedMotion.includes(mc.id);
            return (
              <motion.button
                key={mc.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleMotion(mc.id)}
                className="flex items-center gap-2 p-2.5 rounded-xl text-left"
                style={{
                  background: active ? "rgba(212,175,55,0.12)" : "rgba(255,255,255,0.03)",
                  border: active ? "1px solid rgba(212,175,55,0.4)" : "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <span className="text-base leading-none">{
                  mc.category === "zoom" ? "🔍" :
                  mc.category === "pan" ? "↔️" :
                  mc.category === "tilt" ? "↕️" :
                  mc.category === "dolly" ? "🎥" :
                  mc.category === "orbit" ? "🔄" : "🤝"
                }</span>
                <span className={`text-xs font-medium ${active ? "text-yellow-400" : "text-gray-500"}`}>
                  {mc.label}
                </span>
              </motion.button>
            );
          })}
        </div>
        <div className="mt-3">
          <Slider
            label="Motion Strength"
            value={motionStrength}
            min={0}
            max={100}
            step={5}
            onChange={setMotionStrength}
            unit="%"
          />
        </div>
      </Card>

      {/* Model */}
      <Card>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">AI Model</p>
        <div className="grid grid-cols-1 gap-1.5">
          {VIDEO_MODELS.map((m) => (
            <motion.button
              key={m.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => setModel(m.id)}
              className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm"
              style={{
                background: model === m.id ? "rgba(212,175,55,0.1)" : "rgba(255,255,255,0.03)",
                border: model === m.id ? "1px solid rgba(212,175,55,0.4)" : "1px solid rgba(255,255,255,0.06)",
                color: model === m.id ? "#D4AF37" : "#777",
              }}
            >
              <span className="font-medium">{m.label}</span>
              {model === m.id && <span className="w-2 h-2 rounded-full" style={{ background: "#D4AF37" }} />}
            </motion.button>
          ))}
        </div>
      </Card>

      <GenerateButton
        onClick={handleGenerate}
        loading={loading}
        done={done}
        disabled={!prompt.trim()}
        label="Generate Video"
      />
    </div>
  );
}
