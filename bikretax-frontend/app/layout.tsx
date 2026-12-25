import type { Metadata } from "next";
import localFont from "next/font/local";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "./globals.css";

const inter = localFont({
  src: "./fonts/Inter-VariableFont_opsz,wght.ttf",
  weight: "100 900",
  display: "swap",
  fallback: ["sans-serif"],
  variable: "--font-bikretax",
});

export const ensureStatic = "navigation";

export const metadata: Metadata = {
  title: {
    default: "BikretaX | One workspace for every store",
    template: "%s | BikretaX",
  },
  description:
    "Bring your stores, inventory, sales, and team into one clear workspace with BikretaX.",
  metadataBase: new URL("https://bikretax.com"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="site-body">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
