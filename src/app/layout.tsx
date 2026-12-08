import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Nav } from '@/components/admin/nav';
import { QueryProvider } from '@/providers/QueryProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Random Fandom - Juego de Azar y Premios',
  description: 'Gira la ruleta y gana premios exclusivos.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-[#0b0614] text-white min-h-screen flex flex-col`}>
        <QueryProvider>
          <Nav />
          <main className="flex-1 w-full">{children}</main>
        </QueryProvider>
      </body>
    </html>
  );
}