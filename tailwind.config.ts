import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#061d48",
        body: "#647084",
        surface: "#f5f7fb",
        panel: "#eaf2fb",
        line: "#dde3ee",
        brand: "#0b7cf4",
        cyan: "#4fd0e6",
        mint: "#38cc98"
      },
      boxShadow: {
        soft: "0 14px 35px rgba(6, 29, 72, 0.08)",
        card: "0 20px 55px rgba(6, 29, 72, 0.12)",
        nav: "0 18px 45px rgba(6, 29, 72, 0.10)",
        cta: "0 30px 70px rgba(6, 29, 72, 0.20)"
      }
    }
  },
  plugins: []
};

export default config;
