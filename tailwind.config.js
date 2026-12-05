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
        paper: "#F4F3EE",
        surface: "#FBFAF6",
        ink: "#161A17",
        "ink-soft": "#474F49",
        "ink-mute": "#5F6862",
        rule: "#D5D7CF",
        "rule-strong": "#B9BDB2",
        accent: "#1F5C45",
        "accent-deep": "#143D2E",
        "accent-wash": "#E3EDE7",
        "on-accent": "#F4F3EE",
      },
      fontFamily: {
        sans: ["var(--font-body)", "Arial", "sans-serif"],
        display: ["var(--font-display)", "Arial", "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};
