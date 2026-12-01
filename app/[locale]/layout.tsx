import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { Analytics } from "@/components/layout/Analytics";
import { ThemeScript } from "@/components/ui/ThemeScript";
import { getDictionary } from "@/content";
import {
  hasLocale,
  htmlLang,
  isStaging,
  localeHome,
  locales,
  portfolioLanguages,
  siteUrl,
} from "@/lib/i18n";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  // No font preloads: on a slow link they compete with the stylesheet and delay the first paint.
  // The fallback is metric-adjusted by next/font, so the swap does not shift the layout.
  preload: false,
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700"],
  preload: false,
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  preload: false,
  variable: "--font-jetbrains-mono",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const { meta } = getDictionary(locale);

  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    // Pages override this. The language pair is the portfolio (/sobre <-> /en); the
    // Portuguese pages without an English version declare only their canonical.
    alternates: {
      canonical: localeHome(locale),
      ...(locale === "en" && { languages: portfolioLanguages }),
    },
    ...(isStaging && { robots: { index: false, follow: false } }),
    openGraph: {
      type: "website",
      url: localeHome(locale),
      siteName: "Igor Gaspar",
      title: meta.title,
      description: meta.description,
      locale: locale === "pt" ? "pt_BR" : "en_US",
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

export const viewport: Viewport = {
  themeColor: [{ color: "#07080C" }],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <html
      lang={htmlLang[locale]}
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
