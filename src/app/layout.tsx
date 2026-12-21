import type { Metadata, Viewport } from "next";
import { Geist, Manrope } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { QuickContact } from "@/components/layout/quick-contact";
import { MotionProvider } from "@/components/motion/motion-provider";
import { homeDescription, homeTitle } from "@/lib/content";
import { JsonLd, pageMetadata, siteSchema } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  // Defaults for every page. Each page sets its own canonical URL, so the 404 page doesn't point at the home page.
  ...pageMetadata({ title: homeTitle, description: homeDescription, path: "/", absoluteTitle: true }),
  alternates: null,
  metadataBase: new URL(site.url),
  title: { default: homeTitle, template: `%s | ${site.name}` },
  applicationName: site.name,
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "finance",
  // Phone numbers and addresses are already real links; stop iOS adding its own styling.
  formatDetection: { telephone: false, address: false, email: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${manrope.variable} antialiased`}
    >
      <body className="flex min-h-svh flex-col">
        {/* Keep content visible when JavaScript is unavailable. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <JsonLd data={siteSchema} />
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <QuickContact />
        </MotionProvider>
      </body>
    </html>
  );
}
