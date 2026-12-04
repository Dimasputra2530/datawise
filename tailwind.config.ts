import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0B2348", 2: "#102C55" },
        brand: { DEFAULT: "#1970C9", light: "#EAF2FB" },
        soft: "#F5F7FA",
        ink: "#172B4D",
        muted: "#5B6B85",
        line: "#DCE3EE",
      },
      fontFamily: { sans: ['"Plus Jakarta Sans Variable"', "Inter", "system-ui", "sans-serif"] },
      maxWidth: { page: "1200px" },
    },
  },
  plugins: [],
};
export default config;
