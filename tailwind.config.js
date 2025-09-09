// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        albert: ["Albert Sans", "sans-serif"],
        montserrat: ["Montserrat", "sans-serif"],
        montserratTwo: ['"Montserrat Alternates"', "sans-serif"],
        inter: ["Inter", "serif"],
        raleway: ["Raleway", "serif"],
        montserrat: ["Montserrat", "serif"],
        poppins: ["Poppins", "sans-serif"],
        jakarta: ["Plus Jakarta Sans", "sans-serif"],
        jetbrains: ['"JetBrains Mono"', 'monospace'],

      },
      boxShadow: {
        badge: "0px 4px 4px rgba(0,0,0,0.25)",
      },
    },
  },
  plugins: [],
};
