import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { Photo } from "../config";

interface PhotoGalleryProps {
  photos: Photo[];
}

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [active, setActive] = useState<Photo | null>(null);

  return (
    <section className="py-16 px-6">
      <h2 className="font-display text-3xl md:text-4xl text-plum text-center mb-2">
        Galeri Kenangan
      </h2>
      <p className="text-plum/70 text-center mb-10">
        Beberapa momen favorit bareng kamu
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
        {photos.map((photo, i) => (
          <motion.button
            key={i}
            onClick={() => setActive(photo)}
            whileHover={{ scale: 1.04, rotate: i % 2 === 0 ? -1 : 1 }}
            className="rounded-2xl overflow-hidden shadow-md aspect-square bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-lilac"
          >
            <img
              src={photo.src}
              alt={photo.caption ?? `Foto kenangan ${i + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-plum/70 flex items-center justify-center z-50 px-6"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl overflow-hidden max-w-lg w-full shadow-2xl"
            >
              <img src={active.src} alt={active.caption ?? ""} className="w-full max-h-[70vh] object-cover" />
              <div className="p-4 flex items-center justify-between">
                <p className="text-plum font-medium">{active.caption}</p>
                <button
                  onClick={() => setActive(null)}
                  aria-label="Tutup"
                  className="p-2 rounded-full hover:bg-cream"
                >
                  <X size={20} className="text-plum" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
