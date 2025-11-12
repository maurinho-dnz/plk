import { DefaultTheme } from 'styled-components';

// NOTE: adjust these tokens if you have an official design token file from the brand.
const theme: DefaultTheme = {
  colors: {
    // Unified Electrolux blue used across the app (matches globals.css comments)
    primary: '#005EB8',
    secondary: '#F6F6F6',
    accent: '#FFB300',
    background: '#FFFFFF',
    text: '#333333',
    border: '#E0E0E0',
  },
  fonts: {
    // Recommend adding the official brand font via <link> in index.html or importing a local font.
    main: "'Inter', 'Helvetica Neue', Arial, sans-serif",
  },
  spacing: (factor: number) => `${0.25 * factor}rem`,
};

export default theme;