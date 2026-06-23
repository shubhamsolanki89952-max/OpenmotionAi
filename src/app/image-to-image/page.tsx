"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Repeat2, ChevronDown, ChevronUp } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import PromptInput from "@/components/ui/PromptInput";
import Slider from "@/components/ui/Slider";
import GenerateButton from "@/components/ui/GenerateButton";
import ResultDisplay from "@/components/ui/ResultDisplay";
import ImageUpload from "@/components/ui/ImageUpload";
import Card from "@/components/ui/Card";
import { IMAGE_MODELS, STYLE_PRESETS } from "@/lib/constants";

export default function ImageToImagePage() {
  const [sourceImage, setSourceImage] = useState("");
  const [prompt, setPrompt] = useState("");
  const [strength, setStrength] = useState(70);
  const [guidance, setGuidance] = useState(7);
  const [steps, setSteps] = useState(30);
  const [model, setModel] = useState(IMAGE_MODELS[0].id);
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [resultUrl, setResultUrl] = useState<string | undefined>();
  const [done, setDone] = useState(false);

  const handleGenerate = () => {
    if (!sourceImage || !prompt.trim()) return;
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
        return p + Math.random() * 10;
      });
    }, 200);
  };

  return (
    <div className="px-4 py-6 max-w-lg mx-auto space-y-5">
      <SectionHeader
        icon={Repeat2}
        title="Image to Image"
        subtitle="Transform images with AI-powered style transfer"
      />

      {/* Side by side display */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="text-xs text-gray-500 mb-1.5 font-medium">Original</p>
          {sourceImage ? (
            <div className="aspect-square rounded-xl overflow-hidden" style={{ border: "1px solid rgba(212,175,55,0.2)" }}>
              <img src={sourceImage} alt="Source" className="w-full h-full object-cover" />
            </div>
          ) : (
            <div
              className="aspect-square rounded-xl flex items-center justify-center"
              style={{ background: "#111", border: "1px dashed rgba(212,175,55,0.15)" }}
            >
              <span className="text-2xl opacity-30">📷</span>
            </div>
          )}
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1.5 font-medium">Generated</p>
          <div className="aspect-square">
            <ResultDisplay
              type="image"
              url={resultUrl}
              loading={loading}
              progress={progress}
              onRegenerate={handleGenerate}
            />
          </div>
        </div>
      </div>

      {/* Upload */}
      <Card>
        <ImageUpload
          onImage={setSourceImage}
          image={sourceImage}
          label="Source Image"
        />
      </Card>

      {/* Prompt */}
      <Card>
        <PromptInput
          value={prompt}
          onChange={setPrompt}
          placeholder="Transform this image into a golden cyberpunk scene..."
          rows={3}
        />
        <div className="mt-3">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Style</p>
          <div className="flex flex-wrap gap-1.5">
            {STYLE_PRESETS.slice(0, 8).map((s) => (
              <motion.button
                key={s}
                whileTap={{ scale: 0.93 }}
                onClick={() => setSelectedStyle(selectedStyle === s ? null : s)}
                className="px-2.5 py-1 rounded-lg text-xs font-medium"
                style={{
                  background: selectedStyle === s ? "linear-gradient(135deg,#D4AF37,#FFD700)" : "rgba(255,255,255,0.04)",
                  color: selectedStyle === s ? "#000" : "#666",
                  border: selectedStyle === s ? "1px solid transparent" : "1px solid rgba(255,255,255,0.07)",
                }}
              >
                {s}
              </motion.button>
            ))}
          </div>
        </div>
      </Card>

      {/* Strength */}
      <Card>
        <Slider
          label="Transform Strength"
          value={strength}
          min={0}
          max={100}
          step={5}
          onChange={setStrength}
          unit="%"
          description="Higher = more creative deviation from original"
        />
      </Card>

      {/* Model */}
      <Card>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Model</p>
        <div className="grid grid-cols-1 gap-1.5">
          {IMAGE_MODELS.slice(0, 3).map((m) => (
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

      {/* Advanced */}
      <Card>
        <motion.button onClick={() => setShowAdvanced(!showAdvanced)} className="w-full flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-300">Advanced Settings</span>
          {showAdvanced ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
        </motion.button>
        <AnimatePresence>
          {showAdvanced && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="pt-4 space-y-4">
                <Slider label="Guidance Scale" value={guidance} min={1} max={20} step={0.5} onChange={setGuidance} />
                <Slider label="Inference Steps" value={steps} min={10} max={100} step={5} onChange={setSteps} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      <GenerateButton
        onClick={handleGenerate}
        loading={loading}
        done={done}
        disabled={!sourceImage || !prompt.trim()}
        label="Transform Image"
      />
    </div>
  );
}
