module.exports = {
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "foundation-blueb500": "var(--foundation-blueb500)",
        "foundationprimaryorange-500": "var(--foundationprimaryorange-500)",
        "foundationsecondarygreen-400": "var(--foundationsecondarygreen-400)",
        "gray-100": "var(--gray-100)",
        "gray-300": "var(--gray-300)",
        "gray-400": "var(--gray-400)",
        "gray-800": "var(--gray-800)",
        "gray-900": "var(--gray-900)",
        "pink-500": "var(--pink-500)",
        "rose-500": "var(--rose-500)",
        "slate-800": "var(--slate-800)",
        "slate-900": "var(--slate-900)",
        white: "var(--white)",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        "button-sm": "var(--button-sm-font-family)",
        "heading-xl-semibold": "var(--heading-xl-semibold-font-family)",
        "paragraph-small-regular": "var(--paragraph-small-regular-font-family)",
        "paragraph-small-semibold":
          "var(--paragraph-small-semibold-font-family)",
        "text-input-small": "var(--text-input-small-font-family)",
        "text-normal-14": "var(--text-normal-14-font-family)",
        "text-normal-16": "var(--text-normal-16-font-family)",
        sans: [
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
      boxShadow: {
        "drop-shadow-200": "var(--drop-shadow-200)",
        "shadow-4-2-35": "var(--shadow-4-2-35)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
  },
  plugins: [],
  darkMode: ["class"],
};
