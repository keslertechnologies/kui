// client/tailwind.config.ts

/** @type {import('tailwindcss').Config} */
export default {
  // prefix: "kui:",           // you already have this
  prefix: "kui:",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {},
  },
  corePlugins: {
    preflight: false,
  },
};
