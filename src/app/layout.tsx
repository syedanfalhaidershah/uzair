import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Delicious Restaurant",
  description: "A modern restaurant website built with Next.js 15 and Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-orange-50 text-gray-900">
        <header className="p-4 bg-red-600 text-white flex justify-between items-center">
          <h1 className="text-xl font-bold">🍴 Delicious Restaurant</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>
        <main className="p-6">{children}</main>
        <footer className="p-4 bg-gray-200 text-center">
          © 2025 Delicious Restaurant | All Rights Reserved
        </footer>
      </body>
    </html>
  );
}
