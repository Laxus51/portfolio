import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ImageViewerProvider } from "@/components/viewer/ImageViewerContext";
import { ImageViewer } from "@/components/viewer/ImageViewer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Danyal — Graphic Designer",
  description:
    "Graphic designer focused on brand identity, print, and digital design.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg-primary text-ink">
        <ImageViewerProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ImageViewer />
        </ImageViewerProvider>
      </body>
    </html>
  );
}
