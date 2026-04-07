import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeToggle } from "./components/ThemeToggle";
import { Utensils } from "lucide-react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Per Diem — Restaurant Menu",
  description: "Explore menus across Per Diem restaurant locations, powered by Square.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="app-wrapper" suppressHydrationWarning>
        <header className="site-header">
          <div className="header-inner">
            <div className="header-brand">
              <Utensils className="brand-icon" size={28} />
              <div>
                <div className="brand-name">Per Diem</div>
                <div className="brand-tagline">Restaurant Menu Explorer</div>
              </div>
            </div>
            <div className="header-actions">
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main>
          {children}
        </main>
        <footer className="site-footer">
          Powered by <span>Square</span> · Per Diem © {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
