import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Ya jo bhi font tum use kar rahe ho
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Abdul Raheem Kandhro | Full-Stack Developer",
  description: "Portfolio of Abdul Raheem Kandhro, a Full-Stack Developer & AI enthusiast from Pakistan. Specializing in modern web applications, Next.js, and scalable solutions.",
  keywords: ["Abdul Raheem Kandhro", "Full-Stack Developer", "Web Developer", "React", "Next.js", "Software Engineer", "Pakistan"],
  authors: [{ name: "Abdul Raheem Kandhro" }],
  openGraph: {
    title: "Abdul Raheem Kandhro | Full-Stack Developer",
    description: "Engineering high-performance web applications & AI solutions.",
    url: "https://raheemcode-art.vercel.app", // Yahan baad me apni live domain daal dena
    siteName: "Abdul Raheem Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#05050a] text-slate-300 antialiased`}>
        <Navbar />
        <main className="relative flex flex-col min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}