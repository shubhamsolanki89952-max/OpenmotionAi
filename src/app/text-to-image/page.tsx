"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ImageIcon, ChevronDown, ChevronUp, Shuffle } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import PromptInput from "@/components/ui/PromptInput";
import Slider from "@/components/ui/Slider";
import GenerateButton from "@/components/ui/GenerateButton";
import ResultDisplay from "@/components/ui/ResultDisplay";
import SelectPill from "@/components/ui/SelectPill";
import Card from "@/components/ui/Card";
import { ASPECT_RATIOS, IMAGE_MODELS, STYLE_PRESETS } from "@/lib/constants";

const SAMPLE_PROMPTS = [
  "A cyberpunk city at night with neon golden lights reflecting on rain-soaked streets",
  "Portrait of a regal queen wearing an ornate black and gold crown, photorealistic",
  "Abstract fluid art with black and gold swirling patterns, ultra detailed",
  "A lone astronaut standing on a dark planet with golden stars in the background",
];

export default function TextToImagePage() {
  const [prompt, setPrompt] = useState("");
  const [negPrompt, setNegPrompt] = useState("");
  const [model, setModel] = useState(IMAGE_MODELS[0].id);
  const [aspectRatio, setAspectRatio] = useState(ASPECT_RATIOS[0].id);
  const [steps, setSteps] = useState(30);
  const [guidance, setGuidance] = useState(7);
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [resultUrl, setResultUrl] = useState<string | undefined>();
  const [done, setDone] = useState(false);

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
          setResultUrl(
            `https://picsum.photos/seed/${Math.random().toString(36).slice(2)}/1024/1024`
          );
          setTimeout(() => setDone(false), 2000);
          return 100;
        }
        return p + Math.random() * 12;
      });
    }, 200);
  };

  const randomPrompt = () => {
    setPrompt(SAMPLE_PROMPTS[Math.floor(Math.random() * SAMPLE_PROMPTS.length)]);
  };

  return (
    <div className="px-4 py-6 max-w-lg mx-auto space-y-5">
      <SectionHeader
        icon={ImageIcon}
        title="Text to Image"
        subtitle="Generate images from text descriptions"
      />

      {/* Result */}
      <ResultDisplay
        type="image"
        url={resultUrl}
        loading={loading}
        progress={progress}
        onRegenerate={handleGenerate}
      />

      {/* Prompt */}
      <Card>
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <PromptInput
                value={prompt}
                onChange={setPrompt}
                placeholder="A breathtaking landscape bathed in golden light..."
                rows={3}
              />
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={randomPrompt}
              className="mt-6 w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: "rgba(212,175,55,0.1)",
                border: "1px solid rgba(212,175,55,0.2)",
              }}
            >
              <Shuffle size={16} className="text-yellow-500" />
            </motion.button>
          </div>

          {/* Style presets */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Style
            </p>
            <div className="flex flex-wrap gap-1.5">
              {STYLE_PRESETS.map((style) => (
                <motion.button
                  key={style}
                  whileTap={{ scale: 0.93 }}
                  onClick={() => setSelectedStyle(selectedStyle === style ? null : style)}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium"
                  style={{
                    background:
                      selectedStyle === style
                        ? "linear-gradient(135deg,#D4AF37,#FFD700)"
                        : "rgba(255,255,255,0.04)",
                    color: selectedStyle === style ? "#000" : "#666",
                    border:
                      selectedStyle === style
                        ? "1px solid transparent"
                        : "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  {style}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Model & Ratio */}
      <Card>
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Model
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {IMAGE_MODELS.map((m) => (
                <motion.button
                  key={m.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setModel(m.id)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm"
                  style={{
                    background:
                      model === m.id ? "rgba(212,175,55,0.1)" : "rgba(255,255,255,0.03)",
                    border:
                      model === m.id
                        ? "1px solid rgba(212,175,55,0.4)"
                        : "1px solid rgba(255,255,255,0.06)",
                    color: model === m.id ? "#D4AF37" : "#777",
                  }}
                >
                  <span className="font-medium">{m.label}</span>
                  {model === m.id && (
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ background: "#D4AF37" }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Aspect Ratio
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {ASPECT_RATIOS.map((r) => (
                <motion.button
                  key={r.id}
                  whileTap={{ scale: 0.93 }}
                  onClick={() => setAspectRatio(r.id)}
                  className="py-2 rounded-xl text-xs font-medium text-center"
                  style={{
                    background:
                      aspectRatio === r.id
                        ? "linear-gradient(135deg,#D4AF37,#FFD700)"
                        : "rgba(255,255,255,0.04)",
                    color: aspectRatio === r.id ? "#000" : "#666",
                    border:
                      aspectRatio === r.id
                        ? "1px solid transparent"
                        : "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  {r.id}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Advanced */}
      <Card>
        <motion.button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full flex items-center justify-between"
        >
          <span className="text-sm font-semibold text-gray-300">Advanced Settings</span>
          {showAdvanced ? (
            <ChevronUp size={16} className="text-gray-500" />
          ) : (
            <ChevronDown size={16} className="text-gray-500" />
          )}
        </motion.button>

        <AnimatePresence>
          {showAdvanced && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-4 space-y-4">
                <Slider
                  label="Inference Steps"
                  value={steps}
                  min={10}
                  max={100}
                  step={5}
                  onChange={setSteps}
                  description="More steps = higher quality"
                />
                <Slider
                  label="Guidance Scale"
                  value={guidance}
                  min={1}
                  max={20}
                  step={0.5}
                  onChange={setGuidance}
                  description="How closely to follow the prompt"
                />
                <PromptInput
                  value={negPrompt}
                  onChange={setNegPrompt}
                  label="Negative Prompt"
                  placeholder="blurry, low quality, distorted..."
                  rows={2}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      <GenerateButton
        onClick={handleGenerate}
        loading={loading}
        done={done}
        disabled={!prompt.trim()}
        label="Generate Image"
      />
    </div>
  );
}
