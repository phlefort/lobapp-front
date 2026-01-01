import type { Metadata } from "next";
import { Inter, Public_Sans } from "next/font/google"; // Import both fonts
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const publicSans = Public_Sans({ subsets: ["latin"], variable: '--font-public-sans' });

export const metadata: Metadata = {
    title: "Lobapp",
    description: "Plateforme de veille législative et affaires publiques",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr">
            <head>
                <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
            </head>
            <body className={`${inter.variable} ${publicSans.variable} font-sans bg-gray-50 dark:bg-gray-900 min-h-screen`}>
                {children}
            </body>
        </html>
    );
}
