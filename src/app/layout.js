import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Layout/Navbar/Navbar";
import Footer from "@/components/Layout/Footer/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: {
    default: "First Next Project | Digital Product Studio",
    template: "%s | First Next Project",
  },
  description:
    "Modern multi-page Next.js App Router web application built with Tailwind CSS and DaisyUI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <body className={`${inter.className} min-h-screen flex flex-col bg-base-100`}>
        <header>
          <Navbar />
        </header>
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
