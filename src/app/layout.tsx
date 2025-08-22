import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import {Header} from "./../components/Header";
import {Footer} from "./../components/Footer";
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
  title: "VNPAY Training",
  description: "Nơi tổng hợp các chương trình đào tạo tại VNPAY",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-grow px-8 md:px-16 lg:px-32">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
