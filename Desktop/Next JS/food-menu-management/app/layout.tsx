import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import CartDrawer from './components/CartDrawer';
import ThemeToggle from './components/ThemeToggle';

export const metadata: Metadata = {
  title: 'Katalog Menu Nusantara',
  description: 'Aplikasi katalog dan pemesanan menu makanan',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <CartProvider>
          <ThemeToggle />
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
