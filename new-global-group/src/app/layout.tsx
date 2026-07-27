import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import LoadingScreen from "@/components/ui/LoadingScreen";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.newglobalgroup.com"),
  title: {
    default: "New Global Group | Kurumsal Operasyonlarda Yeni Standart",
    template: "%s | New Global Group",
  },
  description:
    "Türkiye'nin 47 ilinde, 500+ kurumsal müşteriye güvenlik, temizlik, personel tedariki ve tesis yönetimi hizmetleri sunuyoruz. ISO 9001 sertifikalı, 12.000 uzman personel, %98 sözleşme yenileme oranı. Holding, fabrika, AVM ve hastaneler için entegre kurumsal çözümler.",
  keywords: [
    "kurumsal güvenlik hizmetleri",
    "profesyonel temizlik hizmetleri",
    "personel tedarik",
    "tesis yönetimi",
    "kurumsal danışmanlık",
    "teknoloji çözümleri",
    "New Global Group",
    "güvenlik şirketi",
    "temizlik şirketi",
    "İstanbul güvenlik",
    "kurumsal hizmetler",
    "holding güvenlik",
    "AVM güvenlik",
    "hastane güvenlik",
    "fabrika güvenlik",
  ],
  authors: [{ name: "New Global Group" }],
  creator: "New Global Group",
  publisher: "New Global Group",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://www.newglobalgroup.com",
    title: "New Global Group | Kurumsal Operasyonlarda Yeni Standart",
    description:
      "500+ kurum, 47 il, 12.000 uzman personel. Güvenlik, temizlik, tesis yönetimi ve teknoloji çözümlerinde sektör standardını biz belirledik.",
    siteName: "New Global Group",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "New Global Group - Kurumsal Hizmetler",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "New Global Group | Kurumsal Operasyonlarda Yeni Standart",
    description:
      "500+ kurum, 47 il, 12.000 uzman personel. Güvenlik, temizlik, tesis yönetimi ve teknoloji çözümlerinde sektör standardını biz belirledik.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://www.newglobalgroup.com",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  manifest: "/site.webmanifest",
  category: "business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "New Global Group",
              url: "https://www.newglobalgroup.com",
              logo: "https://www.newglobalgroup.com/logo.png",
              description:
                "Türkiye'nin lider kurumsal hizmet sağlayıcısı. Profesyonel güvenlik, temizlik, personel tedarik ve tesis yönetimi.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "İstanbul",
                addressCountry: "TR",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+90-212-000-0000",
                contactType: "customer service",
                availableLanguage: "Turkish",
              },
              sameAs: [
                "https://www.linkedin.com/company/newglobalgroup",
                "https://www.instagram.com/newglobalgroup",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Kurumsal Hizmetler",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Profesyonel Güvenlik Hizmetleri",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Profesyonel Temizlik Hizmetleri",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Personel Tedarik Hizmetleri",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Tesis Yönetimi",
                    },
                  },
                ],
              },
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <LoadingScreen />
        <CustomCursor />
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
