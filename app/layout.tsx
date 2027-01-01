import type { Metadata } from "next";
import { Geist_Mono, Libre_Baskerville, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://viswakarma-upvc.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Viswakarma uPVC & Aluminium | Windows & Doors in Rajahmundry",
    template: "%s",
  },
  description:
    "Viswakarma uPVC & Aluminium has fabricated and installed uPVC and aluminium windows and doors, mosquito mesh and glass railing in Rajahmundry for 25+ years. Bommuru workshop, free site measurement. Call +91 73370 13989 or WhatsApp +91 95056 83584.",
  keywords: [
    "uPVC windows Rajahmundry",
    "uPVC doors Rajahmundry",
    "aluminium windows Rajahmundry",
    "mosquito mesh Rajahmundry",
    "glass railing Rajahmundry",
    "window fabrication Bommuru",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Viswakarma uPVC & Aluminium",
    title: "Viswakarma uPVC & Aluminium | Windows & Doors in Rajahmundry",
    description:
      "25+ years of custom uPVC and aluminium windows and doors, mosquito mesh and glass railing. Fabricated in Bommuru, installed across Rajahmundry. Free site measurement.",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Viswakarma uPVC & Aluminium",
  url: siteUrl,
  telephone: "+91-7337013989",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Door No. 3-144, Venkatagiri Konda Street, Bommuru",
    addressLocality: "Rajahmundry",
    addressRegion: "Andhra Pradesh",
    postalCode: "533124",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 16.966506, longitude: 81.800105 },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "19:00",
    },
  ],
  areaServed: ["Rajahmundry", "Bommuru", "Dowleswaram", "Katheru", "Rajanagaram"],
  makesOffer: [
    "uPVC windows",
    "uPVC doors",
    "Aluminium windows",
    "Aluminium doors",
    "Mosquito mesh",
    "Glass railing",
  ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${libreBaskerville.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
