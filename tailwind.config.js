/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hettaf: {
          // Brand Colors extracted from PDF
          obsidian: '#141412',       // Pure luxury dark background
          charcoal: '#1E1D1A',       // Rich charcoal
          surfaceDark: '#262420',    // Cards in dark mode
          surfaceDarkElevated: '#302E29',
          borderDark: '#3A3731',
          
          taupe: '#7D6F5D',          // Mid-tone warm taupe
          deepTaupe: '#443F35',      // Deep brand taupe from page 1
          camel: '#C4B095',          // Refined brand camel / gold
          sand: '#D6C5B1',           // Light sand
          brass: '#B89569',          // Antique brass accent
          
          alabaster: '#FAF8F5',      // Light mode luxury background
          surfaceLight: '#FFFFFF',   // Light mode cards
          cream: '#F2EFE9',          // Stone light card background
          borderLight: '#E6E1D7',    // Subtle architectural light border
          mutedLight: '#6B665E',     // Readable luxury muted text
          mutedDark: '#A39D93',      // Readable dark muted text
        }
      },
      fontFamily: {
        heading: ['"Almarai"', '"Outfit"', 'sans-serif'],
        body: ['"Almarai"', '"Outfit"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      letterSpacing: {
        'luxury': '0.15em',
        'wide-luxury': '0.25em',
      }
    },
  },
  plugins: [],
}
