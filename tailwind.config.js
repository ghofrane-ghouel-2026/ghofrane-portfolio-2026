/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {
    fontFamily: { sans: ["DM Sans", "sans-serif"], display: ["Space Grotesk", "sans-serif"] },
    colors: { ink: "#090b13", panel: "#111522", mint: "#8df0cf", violet: "#a78bfa" }
  }},
  plugins: []
};
