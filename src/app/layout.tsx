import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import WhatsAppButton from "@/components/layout/whatsapp-button";
import { JsonLd } from "@/components/seo/json-ld";
import { generateOrganizationJsonLd, generateWebsiteJsonLd } from "@/lib/seo/json-ld";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AtoZ Mart - Fresh Groceries & Daily Essentials Online",
  description: "Shop fresh vegetables, fruits, groceries, and daily essentials online. Fast delivery across Tamil Nadu. Best prices guaranteed!",
  keywords: ["online grocery", "Tamil Nadu", "fresh vegetables", "fruits", "daily essentials"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://atozmart.com';
  const organizationJsonLd = generateOrganizationJsonLd(baseUrl);
  const websiteJsonLd = generateWebsiteJsonLd(baseUrl);

  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
