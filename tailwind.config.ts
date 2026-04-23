import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0055d5",
          hover: "#00255c",
          active: "#3887ff",
          secondary: "#7900d5",
          "secondary-hover": "#34005c",
          "secondary-active": "#a938ff",
        },
        surface: {
          DEFAULT: "#ffffff",
          subtle: "#f0f0f0",
          strong: "#141414",
          inactive: "#c7c7c7",
        },
        border: {
          DEFAULT: "#c7c7c7",
          strong: "#141414",
          brand: "#0055d5",
        },
        text: {
          body: "#141414",
          contrast: "#ffffff",
          subdued: "#878787",
          link: "#0055d5",
        },
        accent: {
          blue: {
            100: "#e8f1ff",
            200: "#cee2ff",
            300: "#3887ff",
            400: "#0055d5",
            500: "#00255c",
          },
          purple: {
            100: "#f5e8ff",
            200: "#eaceff",
            300: "#a938ff",
            400: "#7900d5",
            500: "#34005c",
          },
          green: {
            100: "#edfaee",
            200: "#d8f5db",
            300: "#5fd76b",
            400: "#2baa37",
            500: "#124918",
          },
          yellow: {
            100: "#ffffe8",
            200: "#feffce",
            300: "#fcff38",
            400: "#d1d500",
            500: "#5a5c00",
          },
        },
      },
      spacing: {
        "4.5": "1.125rem",
        "18": "4.5rem",
        "22": "5.5rem",
      },
      borderRadius: {
        subtle: "2px",
        secondary: "4px",
        primary: "8px",
        strong: "12px",
        heavy: "24px",
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Oxygen",
          "Ubuntu",
          "Cantarell",
          "Open Sans",
          "Helvetica Neue",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
