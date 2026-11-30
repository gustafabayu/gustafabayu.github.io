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
        paper: "#FFF6E8",
        raised: "#FFFAF2",
        shade: "#F0E2CD",
        ink: "#17243A",
        "ink-soft": "#42506A",
        blue: "#1E4FFF",
        "blue-deep": "#1436CC",
        pink: "#FF3EA5",
        "pink-deep": "#C9117A",
        yellow: "#FFD22A",
      },
      fontFamily: {
        sans: ["var(--font-body)", "Arial", "sans-serif"],
        display: ["var(--font-display)", "Arial", "sans-serif"],
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};