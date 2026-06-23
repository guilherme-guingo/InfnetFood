import React from 'react';
import { AuthProvider } from './src/context/AuthContext.jsx';
import { CartProvider } from './src/context/CartContext.jsx';
import { ThemeProvider } from './src/context/ThemeContext.jsx';
import Routes from './src/routes/index.jsx';

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <CartProvider>
          <Routes />
        </CartProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}