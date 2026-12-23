import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/ThemeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MotionProvider } from "@/components/motion/EditorialMotion";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: {
    default: `${SITE.name} — ${SITE.role}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Full-Stack Developer building scalable web applications, intelligent AI-powered products, and modern digital experiences with Next.js, TypeScript, Python, FastAPI, and LangChain.",
  keywords: [
    "Prakash Singh",
    "Full-Stack Developer",
    "AI Engineer",
    "Software Engineer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "FastAPI",
    "LangChain",
    "RAG",
    "Portfolio",
  ],
  authors: [{ name: SITE.name, url: SITE.siteUrl }],
  creator: SITE.name,
  publisher: SITE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.siteUrl,
    title: `${SITE.name} — ${SITE.role}`,
    description:
      "Scalable web applications, intelligent AI-powered products, technical writing, and engineering case studies by Prakash Singh.",
    siteName: `${SITE.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.role}`,
    description:
      "I build scalable web applications, intelligent AI-powered products, and modern digital experiences.",
    creator: SITE.socials.xHandle,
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
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE.siteUrl}/#person`,
      name: SITE.name,
      url: SITE.siteUrl,
      jobTitle: SITE.role,
      email: `mailto:${SITE.email}`,
      sameAs: [SITE.socials.github, SITE.socials.linkedin, SITE.socials.x],
      description: SITE.tagline,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.siteUrl}/#website`,
      url: SITE.siteUrl,
      name: `${SITE.name} Portfolio`,
      publisher: { "@id": `${SITE.siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "dark",
        inter.variable,
        spaceGrotesk.variable,
        jetbrainsMono.variable
      )}
    >
      <head>
        <link
          rel="preconnect"
          href="https://res.cloudinary.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased min-h-screen bg-[#090909] text-[#F2F0EB] relative selection:bg-[#818CF8]/30 selection:text-[#F2F0EB]">
        <div
          aria-hidden="true"
          className="editorial-grain pointer-events-none fixed inset-0 z-0 opacity-60"
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          <MotionProvider>
            <TooltipProvider>
              <div className="relative z-10">{children}</div>
            </TooltipProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
