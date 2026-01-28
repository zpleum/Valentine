import './globals.css';
import { Sour_Gummy } from 'next/font/google';

const sourGummy = Sour_Gummy({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-sour-gummy',
});

export const metadata = {
    title: 'For You ❤️',
    description: 'A small website made with love.'
};

export default function RootLayout({
    children
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={sourGummy.variable}>
            <body className={sourGummy.className}>{children}</body>
        </html>
    );
}
