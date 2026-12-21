/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      colors: {
        paper: "#FAFAF9",
        ink: "#1C1917",
        muted: "#57534E",
        subtle: "#78716C",
        line: "#E7E5E4",
        accent: {
          DEFAULT: "#0F766E",
          strong: "#115E59",
          soft: "#F0FDFA",
        },
      },
      maxWidth: {
        content: "72rem",
        prose: "40rem",
      },
      letterSpacing: {
        tightest: "-0.035em",
      },
    },
  },
  plugins: [],
};
