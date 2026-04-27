/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        action: {
          300: "#67E8F9",
          400: "#22D3EE",
          500: "#06B6D4",
          600: "#0891B2",
        },
        urgency: {
          300: "#FDBA74",
          400: "#FB923C",
          500: "#F97316",
          600: "#E11D48",
        },
        growth: {
          300: "#BEF264",
          400: "#A3E635",
          500: "#22C55E",
          600: "#16A34A",
        },
        status: {
          300: "#FDE68A",
          400: "#FBBF24",
          500: "#A78BFA",
          600: "#7C3AED",
        },
        explore: {
          300: "#5EEAD4",
          400: "#2DD4BF",
          500: "#8B5CF6",
          600: "#6D28D9",
        },
      },
    },
  },
  plugins: [],
};

