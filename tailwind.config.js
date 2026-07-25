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
          DEFAULT: "#3CD099",
          light: "#6eedc0",
          dark: "#1fa070",
        },
        secondary: "#DF9F53",
        mint: "#F4FDF6",
        ink: "#1B241F",
      },
      fontFamily: {
        display: ["Cairo", "sans-serif"],
        body: ["IBM Plex Sans Arabic", "Cairo", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(60,208,153,0.18)",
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
