import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "sans-serif"],
        display: ["var(--font-fredoka)", "sans-serif"],
      },
      colors: {
        brand: {
          amber: "#F59E0B",
          amberLight: "#FEF3C7",
          rose: "#F43F5E",
          roseLight: "#FFE4E6",
          sky: "#0EA5E9",
          skyLight: "#E0F2FE",
          mint: "#10B981",
          mintLight: "#D1FAE5",
          cream: "#FFFDF7",
        },
      },
      boxShadow: {
        soft: "0 10px 40px -10px rgba(245, 158, 11, 0.15)",
        card: "0 4px 24px -4px rgba(15, 23, 42, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
