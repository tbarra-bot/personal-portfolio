
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { Code2 } from "lucide-react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Personal Portfolio",
  description: "My Personal Portfolio built with Next.js and Shadcn UI",
};

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Education", href: "/education" },
  { name: "Hobbies", href: "/hobbies" },
  { name: "Contact", href: "/contact" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} min-h-screen bg-background text-foreground`}
      >
        {/* Navigation Bar */}
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
          <div className="container mx-auto flex min-h-16 flex-wrap items-center justify-between gap-3 px-4 py-3">

            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <Code2 className="h-6 w-6 text-primary" />
              <span>DevPortfolio</span>
            </Link>

            <nav className="flex flex-wrap items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto max-w-5xl px-4 py-8">
          {children}
        </main>

      </body>
    </html>
  );
}