/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts,scss}", "./src/**/*.html", "./src/**/*.ts"],
  safelist: [
    "bg-sky-500",
    "bg-sky-600",
    "bg-sky-700",
    "bg-sky-800",
    "bg-sky-900",
    "bg-sky-950",
    "bg-sky-500/70",
    "bg-sky-600/70",
    "bg-sky-700/70",
    "bg-sky-800/70",
    "bg-sky-900/70",
    "bg-sky-950/70",
    "ring-sky-400/80",
    "shadow-sky-500/40",
    "hover:ring-sky-500/90",
    // Classes para elementos sem eletronegatividade
    "bg-gray-400/30",
    "ring-gray-400/50",
  ],
  theme: {
    extend: {
      spacing: {
        15: "3.75rem",
        18: "4.5rem",
        19: "4.75rem",
        22: "5.5rem",
      },
      width: {
        15: "3.75rem",
        18: "4.5rem",
        19: "4.75rem",
        22: "5.5rem",
      },
      height: {
        15: "3.75rem",
        18: "4.5rem",
        19: "4.75rem",
        22: "5.5rem",
      },
      screens: {
        xs: "475px",
      },
    },
  },
  plugins: [],
};
