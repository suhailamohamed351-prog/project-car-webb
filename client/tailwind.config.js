/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { fontFamily: { sans: ["DM Sans", "sans-serif"], display: ["Manrope", "sans-serif"] }, colors: { ink: "#24292b", panel: "#ffffff", muted: "#727a7c", accent: "#a77a49" }, boxShadow: { glow: "0 20px 70px rgba(35,41,40,.12)" } } },
  plugins: []
};
