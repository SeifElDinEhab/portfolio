import { Inter, Geist } from "next/font/google";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://seifelzeiny.com"),
  title: "Seif El-Zeiny | Front-end Developer",
  description:
    "Front-end developer that partners with founders to build high-impact websites.",
  openGraph: {
    title: "Seif El-Zeiny | Front-end Developer",
    description: "Partnering with founders to build high-impact websites.",
    url: "https://seifelzeiny.com",
    siteName: "Seif El-Zeiny",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Seif El-Zeiny Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Seif El-Zeiny | Front-end Developer",
    description: "Partnering with founders to build high-impact websites.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Seif El-Zeiny",
  url: "https://seifelzeiny.com",
  jobTitle: "Front-end Developer",
  worksFor: {
    "@type": "Organization",
    name: "Freelance",
  },
  description:
    "Front-end developer that partners with founders to build high-impact websites.",
  knowsAbout: [
    "Front-end Development",
    "Web Development",
    "Framer",
    "CMS Integration",
    "No-code Development",
    "Custom Code Development",
    "Code Overrides",
    "Code Components",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
  ],
  sameAs: ["https://github.com/seifeldinehab", "https://x.com/seifdesigns"],
};

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  fallback: ["sans-serif"],
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-geist",
  fallback: ["sans-serif"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${geist.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
      <GoogleAnalytics gaId="G-R6L1BK2QTG" />
      <GoogleTagManager gtmId="GTM-KFK94KGB" />
    </html>
  );
}
