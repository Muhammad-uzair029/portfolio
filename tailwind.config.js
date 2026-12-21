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
        ink: "#0F172A",
        body: "#475569",
        subtle: "#64748B",
        line: "#E2E8F0",
        canvas: "#F8FAFC",
        surface: "#FFFFFF",
        accent: {
          DEFAULT: "#0F766E",
          strong: "#115E59",
          soft: "#F0FDFA",
        },
      },
      maxWidth: {
        content: "82.5rem",
        prose: "42rem",
      },
      letterSpacing: {
        tightest: "-0.035em",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.04)",
        lift: "0 10px 28px -14px rgba(15, 23, 42, 0.22)",
      },
    },
  },
  plugins: [],
};
