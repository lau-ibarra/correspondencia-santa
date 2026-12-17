import type { Metadata } from 'next';
import { Lora, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  weight: ['500', '600', '700'],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'La Correspondencia de Santa | Correo Oficial de Papá Noel',
  description:
    'Escribe tu carta navideña, envíala directo al taller y recibe una postal personalizada desde el Polo Norte.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${lora.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-[#F8F4EC] font-sans text-[#1C1917] antialiased">
        {children}
      </body>
    </html>
  );
}
