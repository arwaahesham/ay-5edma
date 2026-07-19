/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2E7D32",
          light: "#4CAF50",
          dark: "#1B5E20",
        },
        secondary: "#4CAF50",
        mint: "#F1FFF2",
        ink: "#222222",
      },
      fontFamily: {
        display: ["Cairo", "sans-serif"],
        body: ["IBM Plex Sans Arabic", "Cairo", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(46,125,50,0.18)",
        card: "0 6px 20px -6px rgba(0,0,0,0.08)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        fadeUp: "fadeUp .6s ease forwards",
        floaty: "floaty 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}
