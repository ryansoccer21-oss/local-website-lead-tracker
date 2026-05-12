import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17211f",
        field: "#f5f2ec",
        line: "#ded8cd",
        moss: "#587568",
        rust: "#9d5b38",
        gold: "#d6a84f",
      },
      boxShadow: {
        soft: "0 16px 40px rgba(23, 33, 31, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
