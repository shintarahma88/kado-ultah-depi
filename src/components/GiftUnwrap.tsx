import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fireConfetti } from "../utils/celebration";

interface GiftUnwrapProps {
  name: string;
  onUnwrap: () => void;
}

export default function GiftUnwrap({ name, onUnwrap }: GiftUnwrapProps) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    fireConfetti();
    setTimeout(() => {
      onUnwrap();
    }, 1100);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-b from-blush/40 via-cream to-lilac/30 px-6 text-center overflow-hidden">
      <AnimatePresence>
        {!opening && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-2xl md:text-3xl text-plum mb-8"
          >
            Ada kejutan buat kamu, {name}! 🎁
          </motion.p>
        )}
      </AnimatePresence>

      <button
        onClick={handleOpen}
        aria-label="Buka kado kejutan"
        className="relative focus:outline-none focus-visible:ring-4 focus-visible:ring-lilac rounded-2xl"
      >
        {/* Box */}
        <motion.div
          animate={opening ? { scale: 1.1, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: opening ? 0.3 : 0 }}
          className="w-48 h-40 md:w-64 md:h-52 bg-blush rounded-2xl shadow-xl relative animate-float"
        >
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-6 md:w-8 h-full bg-butter" />
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-6 md:h-8 bg-butter" />
        </motion.div>

        {/* Lid */}
        <motion.div
          animate={
            opening
              ? { y: -140, rotate: -25, opacity: 0 }
              : { y: 0, rotate: 0, opacity: 1 }
          }
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute -top-8 left-1/2 -translate-x-1/2 w-56 md:w-72 h-10 md:h-12 bg-lilac rounded-xl shadow-md"
        />

        {/* Bow */}
        <motion.div
          animate={
            opening
              ? { scale: 0, rotate: 180, opacity: 0 }
              : { scale: 1, rotate: 0, opacity: 1 }
          }
          transition={{ duration: 0.5 }}
          className="absolute -top-14 left-1/2 -translate-x-1/2 text-4xl md:text-5xl"
        >
          🎀
        </motion.div>
      </button>

      {!opening && (
        <p className="mt-8 text-plum/70 font-medium animate-wiggle inline-block">
          tap kadonya ✨
        </p>
      )}
    </div>
  );
}
