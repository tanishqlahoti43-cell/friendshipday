import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Friendship Day Anonymous Confessions",
  description: "Speak what your heart couldn't. A premium cosmic platform for anonymous friendship confessions.",
  keywords: ["friendship day", "anonymous confessions", "cosmic", "maheshwari"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#04030d] text-white">
        <div className="flex-1">{children}</div>
        <footer className="py-6 text-center text-[10px] sm:text-xs font-mono tracking-[0.25em] uppercase select-none opacity-30 hover:opacity-75 transition-opacity duration-300" style={{ color: "rgba(165,180,252,0.7)" }}>
          developed by <span className="font-semibold" style={{ color: "rgba(192,132,252,0.9)" }}>dietcoke4ya</span> <span style={{ color: "rgba(139,92,246,0.5)" }}>|</span> <span className="font-semibold" style={{ color: "rgba(129,140,248,0.9)" }}>tanix</span>
        </footer>
      </body>
    </html>
  );
}
