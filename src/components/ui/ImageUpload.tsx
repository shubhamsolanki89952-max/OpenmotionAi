"use client";
import { motion } from "framer-motion";
import { Upload, X, ImageIcon } from "lucide-react";
import { useRef, useState } from "react";

interface ImageUploadProps {
  onImage: (url: string) => void;
  image?: string;
  label?: string;
}

export default function ImageUpload({ onImage, image, label = "Upload Image" }: ImageUploadProps) {
  const ref = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    onImage(url);
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-gray-300 flex items-center gap-1.5">
        <ImageIcon size={13} className="text-yellow-500" />
        {label}
      </label>
      <input
        ref={ref}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />
      {image ? (
        <div className="relative rounded-xl overflow-hidden aspect-square">
          <img src={image} alt="Uploaded" className="w-full h-full object-cover" />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onImage("")}
            className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center"
            style={{ background: "rgba(0,0,0,0.7)", border: "1px solid rgba(255,255,255,0.2)" }}
          >
            <X size={14} className="text-white" />
          </motion.button>
        </div>
      ) : (
        <motion.div
          whileTap={{ scale: 0.98 }}
          onClick={() => ref.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            e.dataTransfer.files[0] && handleFile(e.dataTransfer.files[0]);
          }}
          className="upload-zone rounded-xl p-8 flex flex-col items-center gap-3 cursor-pointer"
          style={{
            borderColor: dragging ? "rgba(212,175,55,0.7)" : "rgba(212,175,55,0.25)",
            background: dragging ? "rgba(212,175,55,0.06)" : "rgba(255,255,255,0.02)",
          }}
        >
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(212,175,55,0.1)" }}
          >
            <Upload size={22} className="text-yellow-500" />
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-300 font-medium">Tap to upload</p>
            <p className="text-xs text-gray-600 mt-0.5">or drag and drop</p>
          </div>
          <p className="text-xs text-gray-700">PNG, JPG, WebP up to 10MB</p>
        </motion.div>
      )}
    </div>
  );
}
