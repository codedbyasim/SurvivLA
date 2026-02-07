/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#e31837", // ACS Red
          secondary: "#005ea2", // Policy blue
          dark: "#0f172a", // Darker slate for contrast
          accent: "#ffd700", // Warning/Alert gold
        },
        la: {
            sunset: "#fd5e53", // LA Sunset Orange
            ocean: "#2196f3", // Santa Monica Blue
            palm: "#4caf50", // Palm Tree Green
            night: "#2c3e50" // Hollywood Night
        }
      },
      fontFamily: {
        outfit: ["Outfit", "sans-serif"],
      },
      backgroundImage: {
         'la-gradient': 'linear-gradient(to bottom right, #0f172a 0%, #1e1b4b 50%, #312e81 100%)', // Deep La Night
         'la-sunset-gradient': 'linear-gradient(135deg, #1f2937 0%, #4c1d95 50%, #be185d 100%)' // Sunset Vibe
      }
    },
  },
  plugins: [],
};
