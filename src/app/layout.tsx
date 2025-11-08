import type { Metadata } from 'next';
import { Inter } from 'next/font/google'; // You can change this font
import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Configure the font
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
    title: 'Le Shawarmiste - Cuisine Libanaise',
    description: 'Découvrez la meilleure cuisine libanaise à Chavannes-près-Renens. Shawarma, Falafel, Mezzé et plus.',
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="fr">
        <body className={`${inter.variable} font-sans flex flex-col min-h-screen`}>
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        </body>
        </html>
    );
}