# AI Studio — Premium Creative Suite

A complete mobile-first AI-powered image and video generation studio built with Next.js 15, React, Tailwind CSS, TypeScript, and Framer Motion.

## ✨ Features

### Generation Modes
| Feature | Description |
|---------|-------------|
| **Text to Image** | Generate stunning images from text prompts with style presets and model selection |
| **Image to Image** | Transform existing images using AI-powered style transfer |
| **Text to Video** | Bring written descriptions to life as AI-generated videos |
| **Image to Video** | Animate any still image with AI motion controls |

### Advanced Controls
| Feature | Description |
|---------|-------------|
| **Motion Control Panel** | 10 precision camera movement modes with intensity sliders and live preview |
| **Face Lock System** | AI face tracking with lock position, sensitivity, and smoothing controls |
| **Gallery** | Browse, search, filter, like, download, and manage all creations |
| **Settings** | API configuration, quality presets, default models, storage management |

### Motion Control Modes
- 🔍 **Zoom In / Zoom Out** — Focal length adjustments
- ↔️ **Pan Left / Pan Right** — Horizontal camera sweeps
- ↕️ **Tilt Up / Tilt Down** — Vertical camera angles
- 🎥 **Dolly In / Dolly Out** — Physical camera movement toward/away from subject
- 🔄 **Orbit Camera** — 360° rotation around the subject
- 🤝 **Handheld Camera** — Organic, human-feel camera movement simulation

## 🛠 Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **UI Library:** [React 18](https://react.dev/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/)
- **Animations:** [Framer Motion 11](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)

## 🎨 Design System

**Theme:** Premium Black & Gold

| Token | Value |
|-------|-------|
| Background | `#000000` / `#0A0A0A` |
| Card | `#111111` / `#1A1A1A` |
| Gold Primary | `#D4AF37` |
| Gold Light | `#FFD700` |
| Gold Dark | `#B8860B` |
| Text | `#FFFFFF` / `#A0A0A0` |

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with Header + BottomNav
│   ├── page.tsx                # Home dashboard
│   ├── globals.css             # Global styles + custom scrollbar
│   ├── text-to-image/page.tsx  # Text → Image generation
│   ├── image-to-image/page.tsx # Image → Image transformation
│   ├── text-to-video/page.tsx  # Text → Video generation
│   ├── image-to-video/page.tsx # Image → Video animation
│   ├── motion-control/page.tsx # Camera motion control panel
│   ├── face-lock/page.tsx      # Face tracking & lock system
│   ├── gallery/page.tsx        # Media gallery browser
│   └── settings/page.tsx       # App configuration
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Top navigation bar
│   │   └── BottomNav.tsx       # Mobile bottom navigation
│   └── ui/
│       ├── Button.tsx          # Gold/outline/ghost button variants
│       ├── Card.tsx            # Dark card container with gold border
│       ├── Slider.tsx          # Gold-styled range slider
│       ├── PromptInput.tsx     # Text area with character counter
│       ├── ImageUpload.tsx     # Drag & drop image uploader
│       ├── GenerateButton.tsx  # Animated generate CTA with progress
│       ├── ResultDisplay.tsx   # Image/video result with loading animation
│       ├── SectionHeader.tsx   # Page header with icon
│       └── SelectPill.tsx      # Multi-option pill selector
│
└── lib/
    ├── types.ts                # TypeScript type definitions
    └── constants.ts            # Motion controls, models, presets
```

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/shubhamsolanki89952-max/OpenmotionAi.git
cd OpenmotionAi

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5000](http://localhost:5000) in your browser.

### Available Scripts

```bash
npm run dev      # Start development server on port 5000
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 📱 Mobile-First Design

The application is built mobile-first with:
- Fixed header (64px) with logo and notification/menu actions
- Fixed bottom navigation bar with 5 primary routes
- Max content width of `max-w-lg` (512px) centered
- Touch-optimized tap targets (minimum 44px)
- Safe area padding for notched devices
- Disabled text selection and tap highlights for native feel
- Custom gold scrollbar

## 🔌 AI Model Support

### Image Models
- Stable Diffusion XL
- Stable Diffusion 3
- FLUX.1 Pro
- DALL-E 3
- Midjourney v6

### Video Models
- Sora
- Runway Gen-3
- Kling 2.0
- Pika 2.0
- Stable Video Diffusion

## 🛣 Roadmap

- [ ] Real AI API integration (Replicate, Stability AI, OpenAI)
- [ ] User authentication & cloud sync
- [ ] Batch generation queue
- [ ] Prompt history & favorites
- [ ] Advanced face lock with webcam support
- [ ] Export to social media formats
- [ ] Collaborative studio sessions

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

Built with ❤️ using Next.js and premium black & gold design system.
