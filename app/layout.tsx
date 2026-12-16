import type { Metadata, Viewport } from "next";
import { Libre_Franklin } from "next/font/google";
import theme from "../src/theme.json";
import { site } from "../src/data/site";
import "../src/input.css";

const sans = Libre_Franklin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
  display: "swap",
});

const title = `${site.name} | ${site.role}`;

export const metadata: Metadata = {
  title,
  description: site.description,
  keywords: ["application developer", "backend systems", "API development", "web applications"],
  authors: [{ name: site.name }],
  openGraph: {
    title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: theme.palette.paper,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
