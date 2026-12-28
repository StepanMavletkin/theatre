import type { Metadata } from "next";
import { PT_Sans, PT_Serif } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const sans = PT_Sans({ subsets: ["latin", "cyrillic"], weight: ["400", "700"], variable: "--font-sans" });
const serif = PT_Serif({ subsets: ["latin", "cyrillic"], weight: "700", variable: "--font-serif" });

export const metadata: Metadata = { title: "Театр", description: "Афиша и бронирование мест" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans">
        <header className="bg-wine px-4 py-4 text-cream">
          <Link href="/" className="font-serif text-xl font-bold">Театр</Link>
        </header>
        <main className="mx-auto max-w-2xl px-4 py-4">{children}</main>
      </body>
    </html>
  );
}
