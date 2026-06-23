import { MotionControl } from "./types";

export const MOTION_CONTROLS: MotionControl[] = [
  {
    id: "zoom-in",
    label: "Zoom In",
    icon: "ZoomIn",
    description: "Camera zooms closer to the subject",
    category: "zoom",
  },
  {
    id: "zoom-out",
    label: "Zoom Out",
    icon: "ZoomOut",
    description: "Camera zooms away from the subject",
    category: "zoom",
  },
  {
    id: "pan-left",
    label: "Pan Left",
    icon: "ArrowLeft",
    description: "Camera pans horizontally to the left",
    category: "pan",
  },
  {
    id: "pan-right",
    label: "Pan Right",
    icon: "ArrowRight",
    description: "Camera pans horizontally to the right",
    category: "pan",
  },
  {
    id: "tilt-up",
    label: "Tilt Up",
    icon: "ArrowUp",
    description: "Camera tilts vertically upward",
    category: "tilt",
  },
  {
    id: "tilt-down",
    label: "Tilt Down",
    icon: "ArrowDown",
    description: "Camera tilts vertically downward",
    category: "tilt",
  },
  {
    id: "dolly-in",
    label: "Dolly In",
    icon: "Move3d",
    description: "Camera physically moves toward subject",
    category: "dolly",
  },
  {
    id: "dolly-out",
    label: "Dolly Out",
    icon: "Maximize",
    description: "Camera physically moves away from subject",
    category: "dolly",
  },
  {
    id: "orbit-camera",
    label: "Orbit Camera",
    icon: "RotateCcw",
    description: "Camera orbits around the subject",
    category: "orbit",
  },
  {
    id: "handheld-camera",
    label: "Handheld",
    icon: "Vibrate",
    description: "Simulates handheld camera movement",
    category: "handheld",
  },
];

export const IMAGE_MODELS = [
  { id: "sdxl", label: "Stable Diffusion XL" },
  { id: "sd3", label: "Stable Diffusion 3" },
  { id: "flux", label: "FLUX.1 Pro" },
  { id: "dalle3", label: "DALL-E 3" },
  { id: "midjourney", label: "Midjourney v6" },
];

export const VIDEO_MODELS = [
  { id: "sora", label: "Sora" },
  { id: "runway", label: "Runway Gen-3" },
  { id: "kling", label: "Kling 2.0" },
  { id: "pika", label: "Pika 2.0" },
  { id: "stable-video", label: "Stable Video Diffusion" },
];

export const ASPECT_RATIOS = [
  { id: "1:1", label: "Square (1:1)", width: 1024, height: 1024 },
  { id: "16:9", label: "Landscape (16:9)", width: 1344, height: 768 },
  { id: "9:16", label: "Portrait (9:16)", width: 768, height: 1344 },
  { id: "4:3", label: "Classic (4:3)", width: 1152, height: 896 },
  { id: "3:4", label: "Portrait (3:4)", width: 896, height: 1152 },
  { id: "21:9", label: "Cinematic (21:9)", width: 1536, height: 640 },
];

export const STYLE_PRESETS = [
  "Photorealistic",
  "Cinematic",
  "Anime",
  "Digital Art",
  "Oil Painting",
  "Watercolor",
  "Sketch",
  "3D Render",
  "Neon",
  "Vintage",
  "Cyberpunk",
  "Fantasy",
];

export const NAV_ITEMS = [
  { id: "text-to-image", label: "T→I", icon: "Image", path: "/text-to-image" },
  { id: "image-to-image", label: "I→I", icon: "Repeat", path: "/image-to-image" },
  { id: "text-to-video", label: "T→V", icon: "Video", path: "/text-to-video" },
  { id: "image-to-video", label: "I→V", icon: "Film", path: "/image-to-video" },
  { id: "gallery", label: "Gallery", icon: "LayoutGrid", path: "/gallery" },
];
