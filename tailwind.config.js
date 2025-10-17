/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [
    // Use require here so the plugin is resolvable by Tailwind's config loader
    require('@tailwindcss/forms'),
  ],
}
