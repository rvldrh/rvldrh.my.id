import "./globals.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import AnalyticsEvents from "@/components/common/AnalyticsEvents";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import MotionProvider from "@/components/ui/MotionProvider";
import { profile } from "@/content/profile";
import { DEFAULT_THEME, themeInitScript } from "@/lib/themes";

config.autoAddCss = false;

const display = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-mono",
});

const description =
  "Rivaldo Rizky Habibie, frontend and full-stack developer from Malang. Client dashboards, campus platforms, certificates and the work behind them.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.website),
  title: {
    default: `${profile.name}, ${profile.title}`,
    template: `%s · ${profile.name}`,
  },
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.website }],
  creator: profile.name,
  openGraph: {
    type: "website",
    url: profile.website,
    siteName: profile.name,
    title: `${profile.name}, ${profile.title}`,
    description,
    images: [{ url: "/profile.jpeg", alt: profile.name }],
  },
  twitter: { card: "summary_large_image", title: profile.name, description },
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
  icons: [
    { url: "/favicon-16x16.ico", rel: "icon", sizes: "16x16", type: "image/icon" },
    { url: "/favicon-32x32.ico", rel: "icon", sizes: "32x32", type: "image/icon" },
    { url: "/favicon-48x48.ico", rel: "icon", sizes: "48x48", type: "image/icon" },
    { url: "/favicon-64x64.ico", rel: "icon", sizes: "64x64", type: "image/icon" },
  ],
  keywords: [
    "rivaldo rizky habibie",
    "rivaldo rizky",
    "rvldrh",
    "rivaldo-rizky-habibie",
    "rizky rvaldo",
    "pt berlian muda sukses",
    "cv gubuk properti",
    "rivaldo portfolio",
    "frontend developer",
    "full stack developer",
    "web developer malang",
    "rvldrh github",
  ],
};

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
  colorScheme: "dark",
};

const GoogleAnalytics = dynamic(() => import("@/components/common/GoogleAnalytics"), {
  ssr: false,
});
const WebVitals = dynamic(() => import("@/components/common/WebVitals"), { ssr: false });

const isDev = process.env.NODE_ENV === "development";

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Skip to content
        </a>
        {isDev ? (
          <WebVitals />
        ) : (
          <>
            <GoogleAnalytics />
            <AnalyticsEvents />
          </>
        )}
        <Analytics />
        <SpeedInsights />
        <MotionProvider>
          <SiteNav />
          <main id="content">{children}</main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
