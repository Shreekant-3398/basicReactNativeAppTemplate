/** @type {import('tailwindcss').Config} */
const { fontFamily } = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["./App.tsx", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "brand-green": "rgb(var(--brand-green) / <alpha-value>)",
        "brand-blue": "rgb(var(--brand-blue) / <alpha-value>)",
        "btn-primary": "rgb(var(--btn-primary) / <alpha-value>)",
        "btn-secondary": "rgb(var(--btn-secondary) / <alpha-value>)",
        "btn-primary-disabled":
          "rgb(var(--btn-primary-disabled) / <alpha-value>)",
        "btn-disabled": "rgb(var(--btn-disabled) / <alpha-value>)",

        "app-background": "rgb(var(--color-app-background) / <alpha-value>)",
        foreground: "rgb(var(--color-foreground) / <alpha-value>)",
        "form-text": "rgb(var(--color-form-text) / <alpha-value>)",
      },
      fontFamily: {
        // "red-hat": ["var(--font-red-hat)"],
        "red-hat": [
          "RedHatDisplayRegular",
          "RedHatDisplayBlack",
          "RedHatDisplayBlackItalic",
          "RedHatDisplayBold",
          "RedHatDisplayBoldItalic",
          "RedHatDisplayExtraBold",
          "RedHatDisplayExtraBoldItalic",
          "RedHatDisplayItalic",
          "RedHatDisplayLight",
          "RedHatDisplayLightItalic",
          "RedHatDisplayMedium",
          "RedHatDisplayMediumItalic",
          "RedHatDisplaySemiBold",
          "RedHatDisplaySemiBoldItalic",
          ...fontFamily.sans,
        ],
      },
    },
  },
  plugins: [],
};
