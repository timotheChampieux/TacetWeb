import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import clsx from "clsx";
import ClientLayout from "@/components/layout/ClientLayout";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Tacet | Digital Zen",
  description: "Le silence est votre nouvel atout. Application de déconnexion numérique.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={clsx(inter.variable, "font-sans bg-bg-dark text-white min-h-screen selection:bg-accent-violet selection:text-white")}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
