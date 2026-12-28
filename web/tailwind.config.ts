import type { Config } from "tailwindcss";
import { colors, radius } from "./lib/theme";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors,
      borderRadius: { lg: `${radius.button}px`, xl: `${radius.card}px` },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
      },
    },
  },
};
export default config;
