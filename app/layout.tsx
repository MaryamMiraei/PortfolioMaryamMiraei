import type { Metadata } from "next";

import "./globals.css";

import ThemeProvider from "./providers/ThemeProvider";
import I18nProvider from "./providers/i18nProvider";
import { SerwistProvider } from "@serwist/next/react";

const BASE_URL = "https://maryammiraei.ir";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "Maryam Miraei | Frontend Developer",
    template: "%s | Maryam Miraei",
  },

  description:
    "Maryam Miraei is a Frontend Developer specializing in React, Next.js, TypeScript, and modern web technologies. Explore her portfolio, projects, and technical skills.",

  applicationName: "Maryam Miraei Portfolio",

  authors: [
    {
      name: "Maryam Miraei",
      url: BASE_URL,
    },
  ],

  creator: "Maryam Miraei",

  publisher: "Maryam Miraei",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: BASE_URL,
    title: "Maryam Miraei | Frontend Developer",
    description:
      "Explore Maryam Miraei's portfolio, frontend development projects, technical skills, and experience with React and Next.js.",
    siteName: "Maryam Miraei Portfolio",
    locale: "en_US",
    images: [
      {
        url: "/Modern Developer Portfolio Banner.png",
        width: 1200,
        height: 630,
        alt: "Maryam Miraei - Frontend Developer",
      },
    ],
  },

  twitter: {
    card: "summary",
    title: "Maryam Miraei | Frontend Developer",
    description:
      "Frontend Developer specializing in React, Next.js, and TypeScript.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className="min-h-full antialiased bg-body-first dark:bg-body-second"
    >
      <body className="flex flex-col">
        <SerwistProvider
          swUrl="/PortfolioMaryamMiraei/sw.js"
          disable={process.env.NODE_ENV === "development"}
        >
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <I18nProvider>{children}</I18nProvider>
          </ThemeProvider>
        </SerwistProvider>
      </body>
    </html>
  );
}

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });
