import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { celebrateBig } from "../utils/celebration";

interface CandleCakeProps {
  age: number;
  name: string;
}

export default function CandleCake({ age, name }: CandleCakeProps) {
  const candleCount = useMemo(() => Math.min(Math.max(age, 1), 12), [age]);
  const [lit, setLit] = useState<boolean[]>(() => Array(candleCount).fill(true));
  const allBlown = lit.every((l) => !l);

  const blowCandle = (index: number) => {
    setLit((prev) => {
      const next = [...prev];
      next[index] = false;
      const willAllBeBlown = next.every((l) => !l);
      if (willAllBeBlown) {
        setTimeout(() => celebrateBig(), 150);
      }
      return next;
    });
  };

  return (
    <section className="py-16 px-6 text-center bg-white/50">
      <h2 className="font-display text-3xl md:text-4xl text-plum mb-2">
        Waktunya Tiup Lilin 🕯️
      </h2>
      <p className="text-plum/70 mb-10">
        Tap lilinnya
      </p>

      <div className="relative mx-auto w-fit">
        {/* Candles */}
        <div className="flex justify-center gap-3 mb-1">
          {lit.map((isLit, i) => (
            <button
              key={i}
              onClick={() => blowCandle(i)}
              disabled={!isLit}
              aria-label={isLit ? `Tiup lilin ${i + 1}` : `Lilin ${i + 1} sudah padam`}
              className="relative flex flex-col items-center focus:outline-none"
            >
              <div className="relative h-8 flex items-end justify-center">
                {isLit ? (
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="w-2.5 h-4 rounded-full bg-gradient-to-t from-butter to-blush"
                  />
                ) : (
                  <motion.div
                    initial={{ opacity: 0.6, y: 0 }}
                    animate={{ opacity: 0, y: -20 }}
                    transition={{ duration: 1 }}
                    className="w-3 h-3 rounded-full bg-plum/20 blur-sm"
                  />
                )}
              </div>
              <div className="w-1.5 h-8 bg-lilac rounded-sm" />
            </button>
          ))}
        </div>

        {/* Cake */}
        <div className="w-72 md:w-80 h-24 bg-blush rounded-t-3xl relative shadow-lg">
          <div className="absolute inset-x-0 -top-3 h-6 bg-white rounded-full shadow-sm" />
        </div>
        <div className="w-80 md:w-96 h-16 bg-mint rounded-b-3xl -mt-1 shadow-lg" />
      </div>

      <motion.p
        initial={false}
        animate={{ opacity: allBlown ? 1 : 0, y: allBlown ? 0 : 10 }}
        className="font-display text-2xl text-plum mt-10"
      >
        {allBlown ? `Selamat ulang tahun, ${name}! Semoga semua harapanmu terkabul 🥰` : ""}
      </motion.p>
    </section>
  );
}
