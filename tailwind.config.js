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
        paper: "#F4F2EC",
        "paper-2": "#EBE8DF",
        ink: "#111111",
        "ink-soft": "#464642",
        "ink-mute": "#6B6A64",
        rule: "#D6D3C9",
        accent: "#C8102E",
        "accent-deep": "#9E0C24",
        "on-accent": "#F4F2EC",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};
