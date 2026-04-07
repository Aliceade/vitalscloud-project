import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        clinic: {
          50: "#effaf8",
          100: "#d9f5ef",
          200: "#b6eadd",
          300: "#87dcc6",
          400: "#50c9aa",
          500: "#28b18f",
          600: "#1d8e73",
          700: "#1a725e",
          800: "#185b4d",
          900: "#174b41"
        },
        monitor: {
          50: "#eef6ff",
          100: "#dcecff",
          200: "#bad8ff",
          300: "#8bbcff",
          400: "#5793ff",
          500: "#2f6fff",
          600: "#1f54e6",
          700: "#1d43b8",
          800: "#1f3994",
          900: "#1c326f"
        },
        warning: {
          50: "#fff8eb",
          100: "#feefc7",
          200: "#fddd91",
          300: "#fcc756",
          400: "#f7ac1f",
          500: "#e48c10",
          600: "#c26b0d",
          700: "#9d500f",
          800: "#814013",
          900: "#6a3613"
        },
        danger: {
          50: "#fff1f2",
          100: "#ffe0e4",
          200: "#ffc7ce",
          300: "#ffa0ae",
          400: "#ff6e86",
          500: "#f84566",
          600: "#dd234d",
          700: "#ba163e",
          800: "#981639",
          900: "#831736"
        },
        surface: {
          50: "#f9fbfc",
          100: "#eef4f7",
          200: "#dbe7ef",
          300: "#bfd5e3",
          400: "#93b5c9",
          500: "#6b92ab",
          600: "#52758b",
          700: "#405c70",
          800: "#344b5c",
          900: "#2b3d4c"
        }
      },
      boxShadow: {
        clinical: "0 20px 45px -20px rgba(15, 23, 42, 0.35)",
        pulse: "0 0 0 1px rgba(47, 111, 255, 0.16), 0 20px 50px -20px rgba(47, 111, 255, 0.28)"
      },
      backgroundImage: {
        "radial-mesh":
          "radial-gradient(circle at top left, rgba(40, 177, 143, 0.16), transparent 30%), radial-gradient(circle at top right, rgba(47, 111, 255, 0.14), transparent 34%), linear-gradient(180deg, rgba(8, 15, 24, 0.98), rgba(5, 10, 18, 1))"
      },
      borderRadius: {
        "3xl": "1.75rem"
      }
    }
  },
  plugins: []
};

export default config;
