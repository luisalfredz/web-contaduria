import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ingenieria de Sistemas",
  description: "Portal de la carrera de ingenieria de sistemas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`} 
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen relative">
            {/* El contenido principal incluirá el banner y todo lo demás */}
            {children}
            {/* Navbar flotante sobre todo */}
            <div className="absolute top-0 left-0 right-0 z-50">
              <Navbar />
            </div>
            {/* Footer al final */}
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
