import confetti from "canvas-confetti";

const pastelColors = ["#FFC2D9", "#C9B6F0", "#A8E6C1", "#FFDD8A", "#FFFFFF"];

/** Semburan confetti singkat dari tengah bawah layar */
export function fireConfetti() {
  confetti({
    particleCount: 120,
    spread: 90,
    startVelocity: 45,
    origin: { y: 0.7 },
    colors: pastelColors,
  });
}

/** Efek kembang api: beberapa ledakan bergantian dari kiri & kanan */
export function fireFireworks(durationMs = 2200) {
  const end = Date.now() + durationMs;

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 70,
      origin: { x: 0 },
      colors: pastelColors,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 70,
      origin: { x: 1 },
      colors: pastelColors,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

/** Kombinasi confetti + kembang api untuk momen puncak (misal semua lilin tertiup) */
export function celebrateBig() {
  fireConfetti();
  fireFireworks();
}
