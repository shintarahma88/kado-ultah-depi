/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF6EE",
        blush: "#FFC2D9",
        lilac: "#C9B6F0",
        mint: "#A8E6C1",
        butter: "#FFDD8A",
        plum: "#4B2E4D",
      },
      fontFamily: {
        display: ["'Baloo 2'", "cursive"],
        body: ["Quicksand", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        smoke: {
          "0%": { opacity: "0.6", transform: "translateY(0) scale(1)" },
          "100%": { opacity: "0", transform: "translateY(-30px) scale(1.8)" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        wiggle: "wiggle 2s ease-in-out infinite",
        smoke: "smoke 1.2s ease-out forwards",
      },
    },
  },
  plugins: [],
};
