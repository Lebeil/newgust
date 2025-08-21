import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Linkvids Clone — Content Powerhouse",
  description: "Template Next.js inspiré de linkvids.io (placeholders)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[color:var(--background)] text-[color:var(--foreground)]`}>
        <header className="fixed top-0 inset-x-0 z-50 bg-black/10 supports-[backdrop-filter]:bg-black/30 backdrop-blur border-b border-white/10">
          <div className="container h-20 text-white relative flex items-center">
            {/* Logo à gauche */}
            <Link href="/" className="flex items-center gap-3">
              <div className="h-12 w-12 rounded bg-white/70" aria-hidden />
              <span className="text-sm tracking-wider uppercase">Linkvids</span>
            </Link>

            {/* Nav centrée */}
            <nav className="flex absolute inset-x-0 mx-auto w-max items-center gap-6 md:gap-8 text-sm uppercase italic tracking-wide text-white/90 justify-center">
              <Link href="#about" className="nav-link">Sobre nosotros</Link>
              <Link href="#cases" className="nav-link">Casos</Link>
              <Link href="#works" className="nav-link">Trabajos</Link>
              <Link href="#services" className="nav-link">Servicios</Link>
              <Link href="#talents" className="nav-link">Talentos</Link>
              <Link href="#contact" className="nav-link">Contacto</Link>
            </nav>

            {/* Langues à droite */}
            <div className="ml-auto lang-switch text-white/90">
              <span className="lang-active">ES</span>
              <span>EN</span>
            </div>
          </div>
        </header>
        {children}
        <footer className="border-t border-white/10 mt-16">
          <div className="container py-12 grid gap-8 md:grid-cols-3">
            <div>
              <div className="h-8 w-8 rounded bg-white/20 mb-4" aria-hidden />
              <p className="muted text-sm max-w-sm">
                Carrer de l'Energia, 18 — 08940 Cornellà de Llobregat, Barcelona
              </p>
            </div>
            <div>
              <h4 className="text-sm uppercase tracking-wider mb-2">Madrid</h4>
              <p className="muted text-sm">Calle de la Princesa, 2, 6ª plt Puerta 2 — Centro, 28008 Madrid</p>
            </div>
            <div className="flex gap-2 md:justify-end">
              <div className="h-9 w-9 rounded-full bg-white/10" aria-hidden />
              <div className="h-9 w-9 rounded-full bg-white/10" aria-hidden />
              <div className="h-9 w-9 rounded-full bg-white/10" aria-hidden />
              <div className="h-9 w-9 rounded-full bg-white/10" aria-hidden />
              <div className="h-9 w-9 rounded-full bg-white/10" aria-hidden />
            </div>
          </div>
          <div className="border-t border-white/10">
            <div className="container py-6 flex items-center justify-between text-xs text-white/60">
              <div className="flex items-center gap-4">
                <span>© {new Date().getFullYear()} Linkvids Clone</span>
                <Link href="#legal" className="hover:opacity-80">Aviso legal</Link>
                <Link href="#cookies" className="hover:opacity-80">Cookies</Link>
              </div>
              <div>Newsletter (placeholder)</div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
