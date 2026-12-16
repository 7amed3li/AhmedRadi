import type { Metadata, Viewport } from "next";
import {
  Noto_Naskh_Arabic,
  IBM_Plex_Sans_Arabic,
  Aref_Ruqaa,
} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import PageMain from "@/components/PageMain";
import { officeConfig, SITE_URL } from "@/config/officeConfig";
import { Analytics } from "@vercel/analytics/next";

/* Type system (pairing C, chosen from rendered specimens):
   Noto Naskh Arabic variable (400–700) carries display and body;
   IBM Plex Sans Arabic carries data: kickers, caption bars, tables,
   tabular numerals; Aref Ruqaa is handwriting only (signature and
   margin notes). */
const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-naskh",
  display: "swap",
});

const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-plex",
  display: "swap",
  preload: false,
});

const ruqaa = Aref_Ruqaa({
  subsets: ["arabic"],
  weight: ["400"],
  variable: "--font-ruqaa",
  display: "optional",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#0B1528",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const baseUrl = SITE_URL.replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    template: `%s | ${officeConfig.brandName}`,
    default: `${officeConfig.brandName} | رخص البناء والمخططات والرفع المساحي المعتمد في السعودية`,
  },
  description:
    "مكتب أحمد راضي للاستشارات الهندسية والمساحية في السعودية: إصدار رخص البناء، رخص تسوير الأراضي الفضاء، التقارير والرفوعات المساحية، تثبيت الركائز، شهادات إتمام البناء والإشغال، وتحديث الصكوك وفق كود البناء السعودي ومنصة بلدي.",
  keywords: [
    "مكتب أحمد راضي للاستشارات الهندسية",
    "المهندس أحمد راضي",
    "مكتب هندسي",
    "مكتب هندسي معتمد",
    "مكتب استشارات هندسية بالرياض",
    "مكتب هندسي معتمد في جميع أنحاء المملكة العربية السعودية",
    "مكتب مساحة معتمد",
    "رخصة بناء",
    "إصدار رخصة بناء",
    "رخصة تسوير أرض فضاء",
    "تسوير الأراضي الفضاء",
    "تقرير مساحي",
    "إصدار تقرير مساحي بلدي",
    "رفع مساحي",
    "رفع مساحي طبوغرافي",
    "ركائز مساحية",
    "تثبيت ركائز الأرض",
    "شهادة إشغال",
    "شهادة إتمام بناء",
    "إطلاق التيار الكهربائي",
    "تجديد رخصة بناء منتهية",
    "تعديل رخصة بناء",
    "تصحيح وضع المباني القائمة",
    "تحويل من سكني إلى تجاري",
    "تحديث الصكوك الورقية",
    "كود البناء السعودي",
    "منصة بلدي",
    "منصة سلامة الدفاع المدني",
    "البورصة العقارية ناجز",
  ],
  authors: [{ name: officeConfig.engineerName, url: baseUrl }],
  creator: officeConfig.brandName,
  publisher: officeConfig.brandName,
  formatDetection: {
    telephone: true,
  },
  metadataBase: new URL(baseUrl),
  alternates: {
    canonical: baseUrl,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: `${officeConfig.brandName} | مكتب هندسي معتمد في جميع أنحاء المملكة العربية السعودية`,
    description:
      "من صك العقار إلى المخططات والرخصة بخطوات هندسية واضحة وموثوقة بإشراف المهندس أحمد راضي.",
    url: baseUrl,
    siteName: officeConfig.brandName,
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: `${baseUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: officeConfig.brandName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${officeConfig.brandName} | استشارات هندسية ومساحية معتمدة`,
    description:
      "خدمات رخص البناء والتقارير المساحية وشهادات الإشغال وفق كود البناء السعودي.",
    images: [`${baseUrl}/og-image.jpg`],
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
  verification: {
    other: {
      "yandex-verification": "67a856f80c646bf3",
      "naver-site-verification": "4df0c82416573e7e41f9cff27e67e41ca8510fcc",
    },
  },
  other: {
    "geo.region": "SA",
    "geo.placename": "Saudi Arabia",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${baseUrl}/#office`,
        "name": officeConfig.brandName,
        "alternateName": [
          "مكتب أحمد راضي",
          "مكتب أحمد راضي للمساحة",
          "Ahmed Radi Engineering Consulting"
        ],
        "url": baseUrl,
        "logo": `${baseUrl}/logo-clean.webp`,
        "image": `${baseUrl}/logo-clean.webp`,
        "telephone": officeConfig.phone.international,
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "SA",
          "addressRegion": "الرياض ومناطق المملكة"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "24.7136",
          "longitude": "46.6753"
        },
        "areaServed": {
          "@type": "Country",
          "name": "Saudi Arabia"
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Saturday",
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday"
          ],
          "opens": "09:00",
          "closes": "21:00"
        }
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        "url": baseUrl,
        "name": officeConfig.brandName,
        "publisher": {
          "@id": `${baseUrl}/#office`
        },
        "inLanguage": "ar"
      }
    ]
  };

  return (
    <html lang="ar" dir="rtl" className={`scroll-smooth ${naskh.variable} ${plex.variable} ${ruqaa.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans min-h-screen flex flex-col bg-paper text-slate-800 antialiased">
        <Navbar />
        <PageMain>{children}</PageMain>
        <MobileStickyBar />
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
