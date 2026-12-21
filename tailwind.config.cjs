/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class", "[data-mode='dark']"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Inter", "sans-serif"],
        body: ["'Segoe UI'", "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border)) input:focus ring:2 hsl(var(--primary))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        accent: "hsl(var(--accent))",
        primary: "hsl(var(--primary))",
        secondary: "hsl(var(--secondary))",
        destructive: "hsl(var(--destructive))",
        muted: "hsl(var(--muted))",
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
      },
    },
  },
  plugins: [],
}
/** @type {import('postcss').Plugin} */