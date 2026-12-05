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
        desk: "#D8D0BF",
        card: "#F7F2E6",
        "card-raised": "#FBF8F0",
        shade: "#ECE4D2",
        ink: "#241D16",
        "ink-soft": "#584E41",
        "ink-mute": "#6E6353",
        stamp: "#9E2F1B",
        "stamp-deep": "#7A2113",
        "stamp-light": "#E6A493",
        rule: "#CABFA9",
        "rule-soft": "#E0D7C4",
      },
      fontFamily: {
        sans: ["var(--font-body)", "Arial", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      maxWidth: {
        container: "1120px",
      },
    },
  },
  plugins: [],
};
