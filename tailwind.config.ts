// client/tailwind.config.ts

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Add retro customizations here later (colors, fonts, etc.)
    },
  },
  plugins: [],
  prefix: "keslers-ui-",
};
