import type { Metadata } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { ClickSpark } from "@/components/motion/ClickSpark";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { SpotlightTracker } from "@/components/motion/SpotlightTracker";
import { navLinks, site } from "@/content/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Display face. Its width axis gives each part of the site its own voice; see docs/hobbies.md. */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const title = "Bryan Santosa | Machine Learning and Software Engineer";
const description =
  "I build machine learning systems and the interfaces people use them through. Computer Science student at BINUS University.";

export const metadata: Metadata = {
  metadataBase: new URL("https://my-portofolio-kcp8.vercel.app"),
  title: {
    default: title,
    template: "%s | Bryan Santosa",
  },
  description,
  // The site is already dark. This stops the Dark Reader extension from rewriting it before React loads.
  other: { "darkreader-lock": "true" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Bryan Santosa",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Browser extensions add attributes to <html> and <body> before React loads; those are not our mismatches.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${archivo.variable} scroll-pt-16`}
    >
      <body
        suppressHydrationWarning
        className="bg-neutral-950 text-base text-neutral-200 antialiased"
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-orange-500 focus:px-4 focus:py-2 focus:text-neutral-950"
        >
          Skip to content
        </a>
        <MotionProvider>
          <ScrollProgress />
          <ClickSpark />
          <SpotlightTracker />
          <Navbar name={site.name} links={navLinks} />
          <main id="main">{children}</main>
        </MotionProvider>
        <footer className="border-t border-white/10 py-8 text-center text-neutral-400">
          © {new Date().getFullYear()} {site.name}
        </footer>
      </body>
    </html>
  );
}
