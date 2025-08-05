/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    fontFamily: {
      pretendard: ["Pretendard"],
    },
    colors: {
      transperent: "rgba(0, 0, 0, 0)",
      white: "#FFFFFF",
      black: "#000000",
      yellow: "#FFF9C4",

      gray: {
        50: "#F9FAFB",
        100: "#F3F4F6",
        200: "#E5E7EB",
        300: "#D1D5DB",
        400: "#9CA3AF",
        500: "#6B7280",
        600: "#4B5563",
        700: "#374151",
        800: "#1F2937",
        900: "#111827",
      },
    },
    extend: {},
    backgroundImage: {
      cardBg: "url('/public/Subtract.svg')",
    },
  },
  plugins: [],
};
