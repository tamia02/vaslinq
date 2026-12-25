import type { Metadata } from "next";
import { Inter, Instrument_Serif, Noto_Sans_Arabic, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import "./lux.css";
import "./depth.css";
import LuxNav from "@/components/lux/LuxNav";
import LuxFooter from "@/components/lux/LuxFooter";
import Preloader from "@/components/lux/motion/Preloader";
import SmoothScroll from "@/components/lux/motion/SmoothScroll";
import ScrollBar from "@/components/lux/motion/ScrollBar";
import WhatsAppLink from "@/components/lux/WhatsAppLink";
import Launcher from "@/components/assistant/Launcher";
import { SITE_URL, siteJsonLd } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Local-language greetings (Hindi, Arabic) — loaded lazily, used via .font-intl
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["600", "700"], variable: "--font-deva", display: "swap", preload: false });
const arab = Noto_Sans_Arabic({ subsets: ["arabic"], weight: ["600", "700"], variable: "--font-arab", display: "swap", preload: false });

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  preload: false,
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Custom Software Development Company in India | Vaslix",
    template: "%s | Vaslix",
  },
  description:
    "Vaslix develops ERP systems, CRM software, business apps, websites and AI integrations from Kanpur, Uttar Pradesh for companies across India.",
  applicationName: "Vaslix",
  authors: [{ name: "Tasmiya Siddiqui" }],
  openGraph: {
    siteName: "Vaslix",
    type: "website",
    locale: "en_IN",
    images: ["/og.png"],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
};

// Direct home visits play the studio opening. Deep links go straight to their target.
const introScript = `try{if(location.hash || (location.pathname!=="/" && sessionStorage.getItem("vx-intro")))document.documentElement.dataset.intro="seen"}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${inter.variable} ${instrument.variable} ${deva.variable} ${arab.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          {/* Without JS, never leave animated content hidden */}
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}.vx-preloader,.vx-opening{display:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()) }} />
        <link
          rel="preload"
          href="/fonts/vaslix-icons-regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="lux min-h-full flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white">
          Skip to content
        </a>
        <Preloader />
        <SmoothScroll />
        <ScrollBar />
        <LuxNav />
        <main id="main" className="relative flex-1 overflow-x-clip">
          {children}
        </main>
        <LuxFooter />
        <Launcher />
        <WhatsAppLink className="fixed bottom-8 right-8 z-[60] hidden h-14 w-14 shadow-[0_12px_32px_-8px_rgba(37,211,102,0.6)] md:grid" />
      </body>
    </html>
  );
}
