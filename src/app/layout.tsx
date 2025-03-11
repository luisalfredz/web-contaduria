import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme-provider";
import ParticlesBackground from "@/components/Particles";
import ScrollToTop from "@/components/ScrollTop";
import { Suspense } from "react";

import {
  Poppins,
  Roboto,
  Roboto_Mono,
  Noto_Sans,
  Lato,
  Emblema_One,
  Playwrite_AR,
  Bokor,
  Lora,
  Karla,
  Roboto_Slab
} from "next/font/google";

const roboto_mono = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-roboto-mono",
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
      lang="en"
      suppressHydrationWarning
      className={`${roboto_mono.variable}`}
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
