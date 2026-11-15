/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Red Hat dark neutrals
        base: "#151515",
        surface: "#1F1F1F",
        "surface-2": "#292929",
        border: "#383838",
        // Text
        ink: "#F0F0F0",
        muted: "#C7C7C7",
        faint: "#8A8D90",
        // Accents
        accent: "#EE0000", // Red Hat red: fills, borders, buttons
        "accent-soft": "#BE0000", // darker red for button hover
        "accent-ink": "#F56E6E", // lighter red for text on dark (readable contrast)
        cyan: "#73BCF7", // PatternFly light blue
        // Operational status
        healthy: "#34D399",
        warning: "#FBBF24",
        info: "#73BCF7",
      },
      fontFamily: {
        sans: ["'Red Hat Text'", "system-ui", "sans-serif"],
        display: ["'Red Hat Display'", "system-ui", "sans-serif"],
        mono: ["'Red Hat Mono'", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "72rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "grid-move": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "44px 44px" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        blink: {
          "0%, 50%": { opacity: "1" },
          "50.01%, 100%": { opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
        "grid-move": "grid-move 20s linear infinite",
        scanline: "scanline 8s linear infinite",
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};
