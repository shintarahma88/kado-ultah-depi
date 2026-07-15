import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface MusicToggleProps {
  src: string;
}

export default function MusicToggle({ src }: MusicToggleProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    // Coba autoplay pelan-pelan setelah interaksi pertama (browser sering blokir autoplay)
    const tryPlay = () => {
      audioRef.current?.play().then(() => setPlaying(true)).catch(() => {});
      window.removeEventListener("click", tryPlay);
    };
    window.addEventListener("click", tryPlay, { once: true });
    return () => window.removeEventListener("click", tryPlay);
  }, []);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setPlaying(!playing);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <audio ref={audioRef} src={src} loop />
      <button
        onClick={toggle}
        aria-label={playing ? "Matikan musik" : "Nyalakan musik"}
        className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-105 transition-transform focus:outline-none focus-visible:ring-4 focus-visible:ring-lilac"
      >
        {playing ? (
          <Volume2 size={20} className="text-plum" />
        ) : (
          <VolumeX size={20} className="text-plum/50" />
        )}
      </button>
    </div>
  );
}
