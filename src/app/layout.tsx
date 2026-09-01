import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { FloatingWhatsApp } from '@/components/QuickInquiryModal';

export const metadata: Metadata = {
  title: "Janatha Motors | Sri Lanka's #1 Perodua & Proton Genuine Spare Parts Dealer",
  description:
    'Janatha Motors Sri Lanka - Specializing in precision-engineered genuine OEM components for Perodua (Axia, Bezza, Myvi, Viva, Kelisa, Kenari, Ativa) and Proton (Wira, Gen 2, Saga, Persona). Panchikawatta, Colombo 10.',
  keywords: [
    'Janatha Motors',
    'Perodua spare parts Sri Lanka',
    'Proton spare parts Sri Lanka',
    'Axia oil filter',
    'Bezza brake pads',
    'Wira timing belt',
    'Panchikawatta genuine spare parts',
    'Sri Lanka auto parts',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-[#FAFAFA] text-[#181D27] min-h-screen flex flex-col justify-between selection:bg-[#E51D24] selection:text-white">
        <CartProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <CartDrawer />
          <FloatingWhatsApp />
        </CartProvider>
      </body>
    </html>
  );
}
