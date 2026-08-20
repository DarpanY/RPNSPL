/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0B1220",
        secondary: "#101828",
        surface: "#0E1626",
        accent: "#2563EB",
        accent2: "#22D3EE",
        ink: "#EAF0FA",
        muted: "#8592AB",
        hairline: "rgba(234,240,250,0.08)",
      },
      fontFamily: {
        display: ["'Neue Haas Grotesk'", "'SF Pro Display'", "Inter", "sans-serif"],
        body: ["Inter", "'SF Pro Display'", "sans-serif"],
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 15% 10%, rgba(37,99,235,0.20), transparent 45%), radial-gradient(circle at 85% 0%, rgba(34,211,238,0.14), transparent 40%)",
        "fiber-gradient": "linear-gradient(135deg, #0B1220 0%, #101828 55%, #0B1220 100%)",
      },
      boxShadow: {
        glass: "0 8px 40px rgba(0,0,0,0.35)",
        glow: "0 0 40px rgba(37,99,235,0.35)",
        "glow-cyan": "0 0 40px rgba(34,211,238,0.30)",
      },
      letterSpacing: {
        tightest2: "-0.045em",
      },
    },
  },
  plugins: [],
};
