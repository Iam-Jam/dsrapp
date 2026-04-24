/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          sand: "#f6f1e8",
          clay: "#c47a2c",
          ember: "#8a3a12",
          forest: "#24543a",
          ink: "#1f2937",
        },
      },
      boxShadow: {
        panel: "0 18px 40px rgba(100, 67, 25, 0.08)",
      },
      borderRadius: {
        panel: "1.5rem",
      },
    },
  },
  plugins: [],
};
