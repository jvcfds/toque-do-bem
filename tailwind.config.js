/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      /* ==== CORES PRINCIPAIS DO TOQUE DO BEM ==== */
      colors: {
        "azul-escuro": "#1e3a8a",
        "azul-medio": "#2563eb",
        "azul-claro": "#60a5fa",
        "azul-celeste": "#bfdbfe",
      },

      /* ==== FONTES FLUIDAS ==== */
      fontSize: {
        hero: "clamp(2rem, 5vw, 3.5rem)", // para títulos principais
        fluid: "clamp(1rem, 2.5vw, 1.25rem)", // textos médios
      },

      /* ==== RADIUS E SOMBRAS ==== */
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      boxShadow: {
        soft: "0 2px 8px rgba(37, 99, 235, 0.15)",
      },
    },

    /* ==== BREAKPOINTS PERSONALIZADOS ==== */
    screens: {
      xs: "320px",   // Microdevices
      sm: "375px",   // Smartphones pequenos
      md: "475px",   // Smartphones padrão
      lg: "640px",   // Phablets
      xl: "768px",   // Tablets pequenos
      "2xl": "1024px", // Tablets médios e notebooks compactos
      "3xl": "1280px", // Laptops convencionais
      "4xl": "1536px", // Monitores grandes
      "5xl": "1920px", // FullHD / 2K
      "6xl": "2560px", // 2K+ / ultrawide
      "7xl": "3440px", // 4K+ setups multi-monitor
    },
  },
  plugins: [],
};
