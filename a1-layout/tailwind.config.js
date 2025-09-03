/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1D4ED8",
        secondary: "#9333EA",
        grayText: "#6B7280",
        darkblue: "#113D48",
        lightblue: "#1CA8CB",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        manrope: ["Manrope", "sans-serif"],
        montez: ["Montez", "cursive"],
      },
    },
  },
  plugins: [],
};
