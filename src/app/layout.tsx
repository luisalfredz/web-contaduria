import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme-provider";
import ParticlesBackground from "@/components/Particles";
import ScrollToTop from "@/components/ScrollTop";
import { Suspense } from "react";

import { Fraunces } from "next/font/google";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "700"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: process.env.APP_NAME,
  description: "Portal de la carrera de " + process.env.APP_NAME,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${fraunces.variable} antialiased`}
    >
      <body className={` antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ParticlesBackground />
          <div className="min-h-screen relative">
            <Suspense>
              <Navbar />
            </Suspense>
            <main className="w-full">{children}</main>
            <Footer />
          </div>
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
