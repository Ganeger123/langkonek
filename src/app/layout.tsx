import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LangKonek - Learn Languages with AI",
  description: "Practice speaking, improve grammar, and connect with language partners. Built for Haitian learners who want to unlock new opportunities.",
  keywords: ["LangKonek", "language learning", "AI tutor", "English", "Spanish", "French", "Haiti", "Haitian Creole"],
  authors: [{ name: "LangKonek Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "LangKonek - Learn Languages with AI",
    description: "Practice speaking, improve grammar, and connect with language partners",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
