/** @type {import('tailwindcss').Config} */
export default {
  // Ye batata hai Tailwind ko ki kaunse files me classes use ho rahi hain
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Apna custom color palette - professional look ke liye
        primary: {
          50: "#eef2ff",
          100: "#e0e7ff",
          500: "#4f46e5",
          600: "#4338ca",
          700: "#3730a3",
        },
      },
    },
  },
  plugins: [],
};
