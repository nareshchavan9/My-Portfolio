import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Naresh Chavan | Full-Stack Developer & ML Enthusiast",
  description: "Portfolio of Naresh Chavan, a Computer Science student specializing in MERN stack, Java, and Machine Learning.",
  keywords: ["Naresh Chavan", "Portfolio", "Full-Stack Developer", "Machine Learning", "MERN Stack", "Computer Science"],
  authors: [{ name: "Naresh Chavan" }],
};

import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased selection:bg-sky-500/30 selection:text-sky-200 transition-colors duration-300`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
