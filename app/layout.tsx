import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
// @ts-expect-error Global CSS is handled by Next.js, not TypeScript module resolution.
import "./globals.css";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Minhajul Yusri Khairi — Data Analyst & Data Scientist",
  description:
    "Portfolio of Minhajul Yusri Khairi, Data Analyst & Data Scientist who turns messy data into clear decisions, with hands-on analytics experience at Bank Rakyat Indonesia.",
  metadataBase: new URL("https://minhajul-portofolio.vercel.app"),
  openGraph: {
    title: "Minhajul Yusri Khairi — Data Analyst & Data Scientist",
    description:
      "Turning messy data into clear decisions.",
    url: "https://minhajul-portofolio.vercel.app",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
