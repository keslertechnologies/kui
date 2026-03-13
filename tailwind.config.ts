// client/tailwind.config.ts

/** @type {import('tailwindcss').Config} */
export default {
  // prefix: "kui:",           // you already have this
  prefix: "kui-",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Add retro customizations here later (colors, fonts, etc.)
    },
  },
  corePlugins: {
    preflight: false, // keep this (prevents library from injecting global resets)
  },
};
