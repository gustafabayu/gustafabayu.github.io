/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.5rem",
        sm: "2rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1200px",
      },
    },
    extend: {
      colors: {
        board: "#17130F",
        "board-deep": "#0F0C09",
        sheet: "#EFE6D3",
        "sheet-2": "#E6DAC2",
        "sheet-3": "#DCCFB4",
        ink: "#1A1510",
        "ink-soft": "#4A4034",
        "ink-mute": "#6B5F4F",
        red: "#C1271B",
        "red-deep": "#8F1A12",
        "on-red": "#F7EFE0",
        rule: "#C9BDA5",
        "muted-board": "#C9BDA5",
      },
      fontFamily: {
        sans: ["var(--font-body)", "Georgia", "serif"],
        display: ["var(--font-display)", "Arial Narrow", "Arial", "sans-serif"],
      },
      maxWidth: {
        container: "1240px",
      },
    },
  },
  plugins: [],
};
