import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
    <html lang="en" className="scroll-pt-20">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
