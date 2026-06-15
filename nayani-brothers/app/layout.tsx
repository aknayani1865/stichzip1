import type { Metadata } from "next";
import { Playfair_Display, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nayani Brothers | Elevating Brilliance Since 1990",
  description:
    "Discover premium certified and non-certified diamonds from Nayani Brothers – trusted for over three decades of unparalleled craftsmanship and global excellence.",
  icons: {
    icon: "/nayani-logo.png",
    shortcut: "/nayani-logo.png",
    apple: "/nayani-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`scroll-smooth ${playfair.variable} ${hanken.variable}`}>
      <body className="min-h-screen antialiased" style={{ fontFamily: "var(--font-hanken), sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
