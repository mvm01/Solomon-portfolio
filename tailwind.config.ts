import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        platinum: "#E5E4E2",
        silver: "#C0C0C0",
        graphite: "#2B2B2B",
        cloud: "#FFFFFF",
      },
      boxShadow: {
        soft: "0 20px 45px rgba(43, 43, 43, 0.08)",
      },
      backgroundImage: {
        "metallic-radial":
          "radial-gradient(circle at top, rgba(255,255,255,0.92), rgba(229,228,226,0.65) 45%, rgba(192,192,192,0.24) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;

