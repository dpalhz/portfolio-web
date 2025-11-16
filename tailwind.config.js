/** @type {import('tailwindcss').Config} */
import typography from "@tailwindcss/typography";

const githubPalette = {
  light: "#f6f8fa",
  lighter: "#e6edf3",
  dark: "#010409",
  surface: "#161b22",
  card: "#1d2230",
  border: "#30363d",
  ink: "#0d1117",
  accent: "#2f81f7",
  success: "#3fb950",
  magenta: "#ff7b72",
  purple: "#8957e5",
};

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        github: githubPalette,
        ink: githubPalette.ink,
      },
      boxShadow: {
        "github-card": "0 25px 60px rgba(1,4,9,0.35)",
        "github-soft": "0 10px 25px rgba(15,23,42,0.15)",
        "github-outline": "0 0 0 1px rgba(48,54,61,0.5)",
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at center, rgba(47,129,247,0.08) 0, transparent 70%)",
      },
      fontFamily: {
        sans: ["Space Grotesk", "Poppins", "Inter", "sans-serif"],
        display: ["Space Grotesk", "Poppins", "Inter", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2.5rem",
      },
    },
  },
  plugins: [typography],
};
