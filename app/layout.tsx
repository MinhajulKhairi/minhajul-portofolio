import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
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

const TITLE =
  "Minhajul Yusri Khairi — Data Analyst & Applied Data Scientist";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "Portfolio of Minhajul Yusri Khairi, a Data Analyst & Applied Data Scientist with hands-on analytics experience at Bank Rakyat Indonesia.",
  metadataBase: new URL("https://minhajul-portofolio.vercel.app"),
  openGraph: {
    title: TITLE,
    description: "Turning messy data into clear decisions.",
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
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
