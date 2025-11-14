// constants/theme.ts

export const COLORS = {
  // --- Palet Pink/Teal ---
  primary: '#FF1493',       // Pink Terang
  secondary: '#6c757d',     // Abu-abu lembut
  accent: '#20c997',        // Teal / Hijau Mint
  
  // --- Warna standar ---
  white: '#FFFFFF',         // Biarkan ini untuk warna KARTU
  background: '#F5FFFA',    // BARU: Warna Latar Belakang (Mint Cream)
  
  lightGray: '#F5F5F5',
  darkGray: '#333333',
  danger: '#D32F2F',
  black: '#000000',
  gray: '#808080',
};

export const SIZES = {
  base: 8,
  small: 12,
  font: 14,
  medium: 16,
  large: 18,
  
  h1: 48,
  h2: 24,
  h3: 20,
  
  padding: 24,
  radius: 12,
};

// Objek helper untuk styling umum
export const STYLES = {
  container: {
    flex: 1,
    backgroundColor: COLORS.background, // Ganti dari white ke background
    padding: SIZES.padding,
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
};