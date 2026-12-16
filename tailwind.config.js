/** @type {import('tailwindcss').Config} */
const { palette } = require("./src/theme.json");

const cssVariables = Object.fromEntries(
  Object.entries(palette).map(([name, value]) => [`--${name}`, value])
);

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
      colors: Object.fromEntries(
        Object.keys(palette).map((name) => [name, `var(--${name})`])
      ),
      fontFamily: {
        sans: ["var(--font-sans)", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [
    function ({ addBase }) {
      addBase({ ":root": cssVariables });
    },
  ],
};
