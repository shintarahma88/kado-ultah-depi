import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { fireConfetti } from "../utils/celebration";

interface Wish {
  id: number;
  name: string;
  message: string;
}

const initialWishes: Wish[] = [
  { id: 1, name: "Aku", message: "Semoga tahun ini penuh kebahagiaan buat kamu! 💕" },
];

export default function WishesWall() {
  const [wishes, setWishes] = useState<Wish[]>(initialWishes);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setWishes((prev) => [
      { id: Date.now(), name: name.trim(), message: message.trim() },
      ...prev,
    ]);
    setName("");
    setMessage("");
    fireConfetti();
  };

  return (
    <section className="py-16 px-6">
      <h2 className="font-display text-3xl md:text-4xl text-plum text-center mb-2">
        Ucapan untuk Kamu
      </h2>
      <p className="text-plum/70 text-center mb-10">
        Tulis ucapan manis di bawah ini
      </p>

      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto bg-white/70 backdrop-blur rounded-2xl shadow-md p-6 mb-10 flex flex-col gap-3"
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama kamu"
          maxLength={40}
          className="rounded-xl border border-lilac/40 px-4 py-2 bg-cream focus:outline-none focus:ring-2 focus:ring-lilac"
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tulis ucapan ulang tahunmu..."
          maxLength={200}
          rows={3}
          className="rounded-xl border border-lilac/40 px-4 py-2 bg-cream focus:outline-none focus:ring-2 focus:ring-lilac resize-none"
        />
        <button
          type="submit"
          className="bg-blush hover:bg-blush/80 transition-colors text-plum font-semibold rounded-xl py-2.5 shadow-sm"
        >
          Kirim Ucapan 💌
        </button>
        <p className="text-xs text-plum/50 text-center">
          Catatan: ucapan tersimpan sementara di halaman ini saja (belum terhubung ke server).
        </p>
      </form>

      <div className="max-w-2xl mx-auto grid gap-4 sm:grid-cols-2">
        <AnimatePresence initial={false}>
          {wishes.map((w) => (
            <motion.div
              key={w.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-2xl shadow-sm p-4 border border-lilac/20"
            >
              <div className="flex items-center gap-2 mb-1">
                <Heart size={16} className="text-blush fill-blush" />
                <span className="font-semibold text-plum text-sm">{w.name}</span>
              </div>
              <p className="text-plum/80 text-sm">{w.message}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
