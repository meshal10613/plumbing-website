import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
    variable: "--font-sans",
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
    title: "Plumbin - Premium Plumbing Solutions",
    description:
        "Professional and reliable plumbing services for your home and business. Available 24/7.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${outfit.variable} h-full antialiased`}>
            <body className="min-h-full bg-white text-brand-text flex flex-col">
                {children}
            </body>
        </html>
    );
}
