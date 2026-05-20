import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "La Patisserie | Artisan French Café & Patisserie — Addis Ababa",
  description:
    "Discover La Patisserie on Menelik II Avenue, Addis Ababa — an artisan French-style café and patisserie offering handcrafted pastries, signature cakes, and exceptional coffee in a warm, elegant atmosphere.",
  keywords:
    "La Patisserie, French café Addis Ababa, artisan pastries Ethiopia, patisserie Addis Ababa, handcrafted cakes, Menelik II Avenue café, best café Addis Ababa",
  openGraph: {
    title: "La Patisserie | Artisan French Café & Patisserie",
    description:
      "Handcrafted pastries, signature cakes, and exceptional coffee in the heart of Addis Ababa.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
