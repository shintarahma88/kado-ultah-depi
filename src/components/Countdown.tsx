import { useEffect, useRef, useState } from "react";
import { celebrateBig } from "../utils/celebration";

interface CountdownProps {
  targetDate: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

function getTimeLeft(target: string): TimeLeft {
  const diff = new Date(target).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: false,
  };
}

export default function Countdown({ targetDate }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft(targetDate));
  const celebratedRef = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  useEffect(() => {
    if (timeLeft.done && !celebratedRef.current) {
      celebratedRef.current = true;
      celebrateBig();
    }
  }, [timeLeft.done]);

  const units = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <section className="py-16 px-6 text-center">
      <h2 className="font-display text-3xl md:text-4xl text-plum mb-2">
        {timeLeft.done ? "Hari ini adalah harinya! 🎉" : "Hitung Mundur"}
      </h2>
      <p className="text-plum/70 mb-8">
        {timeLeft.done
          ? "Selamat merayakan hari spesial ini."
          : "Menuju hari yang paling ditunggu"}
      </p>

      <div className="flex justify-center gap-3 md:gap-6 flex-wrap">
        {units.map((u) => (
          <div
            key={u.label}
            className="bg-white/70 backdrop-blur rounded-2xl shadow-md px-5 py-4 md:px-7 md:py-6 min-w-[80px]"
          >
            <div className="font-display text-3xl md:text-4xl text-plum">
              {String(u.value).padStart(2, "0")}
            </div>
            <div className="text-xs md:text-sm text-plum/60 mt-1 font-semibold uppercase tracking-wide">
              {u.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
