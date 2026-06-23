"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutGrid, Search, Filter, Download, Trash2, X, ImageIcon, Film, Play } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const MOCK_ITEMS = [
  { id: "1", type: "image", url: "https://picsum.photos/seed/gold1/600/600", prompt: "Golden cyberpunk city", createdAt: "2h ago", liked: true },
  { id: "2", type: "video", url: "", thumbnail: "https://picsum.photos/seed/vid1/600/600", prompt: "Dragon flying over neon city", createdAt: "3h ago", liked: false },
  { id: "3", type: "image", url: "https://picsum.photos/seed/dark2/600/600", prompt: "Black rose with gold petals", createdAt: "5h ago", liked: true },
  { id: "4", type: "image", url: "https://picsum.photos/seed/queen3/600/600", prompt: "Regal queen in golden armor", createdAt: "Yesterday", liked: false },
  { id: "5", type: "video", url: "", thumbnail: "https://picsum.photos/seed/vid2/600/600", prompt: "Abstract liquid gold", createdAt: "Yesterday", liked: true },
  { id: "6", type: "image", url: "https://picsum.photos/seed/cyber4/600/600", prompt: "Cyberpunk samurai", createdAt: "2 days ago", liked: false },
  { id: "7", type: "image", url: "https://picsum.photos/seed/space5/600/600", prompt: "Space nebula in gold", createdAt: "2 days ago", liked: true },
  { id: "8", type: "video", url: "", thumbnail: "https://picsum.photos/seed/vid3/600/600", prompt: "Glowing particles", createdAt: "3 days ago", liked: false },
  { id: "9", type: "image", url: "https://picsum.photos/seed/myst6/600/600", prompt: "Mystical forest at night", createdAt: "3 days ago", liked: false },
];

type FilterType = "all" | "image" | "video";

export default function GalleryPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [selected, setSelected] = useState<string | null>(null);
  const [items, setItems] = useState(MOCK_ITEMS);
  const [showDelete, setShowDelete] = useState(false);

  const filtered = items.filter((item) => {
    const matchSearch = item.prompt.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || item.type === filter;
    return matchSearch && matchFilter;
  });

  const selectedItem = items.find((i) => i.id === selected);

  const toggleLike = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, liked: !item.liked } : item
      )
    );
  };

  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setSelected(null);
    setShowDelete(false);
  };

  return (
    <div className="px-4 py-6 max-w-lg mx-auto">
      <SectionHeader
        icon={LayoutGrid}
        title="Gallery"
        subtitle={`${items.length} creations`}
      />

      {/* Search + Filter */}
      <div className="flex gap-2 mb-4">
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search creations..."
            className="w-full pl-8 pr-3 py-2.5 rounded-xl text-sm text-gray-300 placeholder-gray-700 outline-none"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(212,175,55,0.15)",
              caretColor: "#D4AF37",
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(212,175,55,0.5)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(212,175,55,0.15)")}
          />
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-5">
        {(["all", "image", "video"] as FilterType[]).map((f) => (
          <motion.button
            key={f}
            whileTap={{ scale: 0.93 }}
            onClick={() => setFilter(f)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold capitalize"
            style={{
              background: filter === f ? "linear-gradient(135deg,#D4AF37,#FFD700)" : "rgba(255,255,255,0.04)",
              color: filter === f ? "#000" : "#666",
              border: filter === f ? "1px solid transparent" : "1px solid rgba(255,255,255,0.07)",
            }}
          >
            {f === "image" ? <ImageIcon size={11} /> : f === "video" ? <Film size={11} /> : <LayoutGrid size={11} />}
            {f === "all" ? "All" : f === "image" ? "Images" : "Videos"}
            <span className="ml-0.5 opacity-70">
              {f === "all" ? items.length : items.filter((i) => i.type === f).length}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-3 opacity-30">🖼️</div>
          <p className="text-gray-600 text-sm">No results found</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelected(item.id)}
              className="relative aspect-square rounded-xl overflow-hidden cursor-pointer"
              style={{ border: "1px solid rgba(212,175,55,0.1)" }}
            >
              <img
                src={item.type === "video" ? item.thumbnail : item.url}
                alt={item.prompt}
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div
                className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity flex items-end p-1.5"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }}
              >
                <p className="text-xs text-white leading-tight line-clamp-2">{item.prompt}</p>
              </div>
              {/* Video badge */}
              {item.type === "video" && (
                <div className="absolute top-1.5 left-1.5 w-5 h-5 rounded-full bg-black/70 flex items-center justify-center">
                  <Play size={8} className="text-yellow-400 ml-0.5" />
                </div>
              )}
              {/* Like badge */}
              {item.liked && (
                <div className="absolute top-1.5 right-1.5 text-xs">❤️</div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col"
            style={{ background: "rgba(0,0,0,0.95)" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-4" style={{ borderBottom: "1px solid rgba(212,175,55,0.1)" }}>
              <div>
                <p className="text-sm font-semibold text-white">Creation Detail</p>
                <p className="text-xs text-gray-600">{selectedItem.createdAt}</p>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelected(null)}
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.07)" }}
              >
                <X size={16} className="text-gray-400" />
              </motion.button>
            </div>

            {/* Image/Video */}
            <div className="flex-1 flex items-center justify-center p-4">
              <img
                src={selectedItem.type === "video" ? selectedItem.thumbnail : selectedItem.url}
                alt={selectedItem.prompt}
                className="max-w-full max-h-full rounded-2xl object-contain"
                style={{ border: "1px solid rgba(212,175,55,0.2)" }}
              />
            </div>

            {/* Prompt */}
            <div className="px-4 py-3" style={{ borderTop: "1px solid rgba(212,175,55,0.1)" }}>
              <p className="text-xs text-gray-500 mb-1 font-medium uppercase tracking-wider">Prompt</p>
              <p className="text-sm text-gray-300">{selectedItem.prompt}</p>
            </div>

            {/* Actions */}
            <div
              className="flex items-center gap-3 px-4 py-4 safe-bottom"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => toggleLike(selectedItem.id)}
                className="flex-1 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                style={{
                  background: selectedItem.liked ? "rgba(239,68,68,0.15)" : "rgba(255,255,255,0.05)",
                  border: selectedItem.liked ? "1px solid rgba(239,68,68,0.3)" : "1px solid rgba(255,255,255,0.08)",
                  color: selectedItem.liked ? "#f87171" : "#777",
                }}
              >
                {selectedItem.liked ? "❤️" : "🤍"}
                {selectedItem.liked ? "Liked" : "Like"}
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.9 }}
                className="flex-1 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                style={{
                  background: "linear-gradient(135deg,#D4AF37,#FFD700)",
                  color: "#000",
                }}
              >
                <Download size={15} />
                Save
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowDelete(true)}
                className="w-12 py-3 rounded-xl flex items-center justify-center"
                style={{
                  background: "rgba(239,68,68,0.1)",
                  border: "1px solid rgba(239,68,68,0.25)",
                }}
              >
                <Trash2 size={15} className="text-red-400" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete confirm */}
      <AnimatePresence>
        {showDelete && selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-end justify-center px-4 pb-8"
            style={{ background: "rgba(0,0,0,0.7)" }}
          >
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="w-full max-w-lg rounded-2xl p-5"
              style={{ background: "#111", border: "1px solid rgba(239,68,68,0.3)" }}
            >
              <h3 className="text-base font-bold text-white mb-1">Delete Creation?</h3>
              <p className="text-sm text-gray-500 mb-5">This action cannot be undone.</p>
              <div className="flex gap-3">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setShowDelete(false)}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "#777" }}
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => deleteItem(selected)}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold"
                  style={{ background: "rgba(239,68,68,0.2)", border: "1px solid rgba(239,68,68,0.4)", color: "#f87171" }}
                >
                  Delete
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
