/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        lichGray: "#a9a795",
        sourBubba: "#87814b",
        tapioca: "#dcccbc",
        summerBeige: "#dcc4bc",
        limescent: "#dfd5b4",
      },
      fontFamily: {
        montserrat: ['"Montserrat", sans-serif'],
        gaMaamli: ['"Ga Maamli", sans-serif'],
      },
      borderRadius: {
        imgRadius: "60% 40% 30% 70% / 60% 30% 70% 40% ",
      },
    },
  },
  plugins: [],
}

