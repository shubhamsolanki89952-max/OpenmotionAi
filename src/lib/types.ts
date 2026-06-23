export type FeatureMode =
  | "text-to-image"
  | "image-to-image"
  | "text-to-video"
  | "image-to-video"
  | "motion-control"
  | "face-lock"
  | "gallery"
  | "settings";

export interface MotionControl {
  id: string;
  label: string;
  icon: string;
  description: string;
  category: "zoom" | "pan" | "tilt" | "dolly" | "orbit" | "handheld";
}

export interface GenerationSettings {
  width: number;
  height: number;
  steps: number;
  guidance: number;
  seed: number;
  model: string;
}

export interface VideoSettings extends GenerationSettings {
  duration: number;
  fps: number;
  motionStrength: number;
}

export interface GalleryItem {
  id: string;
  type: "image" | "video";
  url: string;
  prompt: string;
  createdAt: Date;
  settings?: GenerationSettings | VideoSettings;
  thumbnail?: string;
}

export interface FaceLockSettings {
  enabled: boolean;
  sensitivity: number;
  trackingMode: "single" | "multiple";
  lockStrength: number;
  smoothing: number;
}

export interface AppSettings {
  theme: "dark";
  quality: "draft" | "standard" | "high" | "ultra";
  autoSave: boolean;
  notifications: boolean;
  safeMode: boolean;
  watermark: boolean;
  apiKey: string;
  defaultModel: string;
}
