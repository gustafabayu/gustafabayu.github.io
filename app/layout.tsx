import type { Metadata, Viewport } from "next";
import { Libre_Franklin } from "next/font/google";
import "../src/input.css";

const sans = Libre_Franklin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gustafa Bayu | Freelance Application Developer",
  description:
    "Gustafa Bayu is a freelance application developer focused on backend systems, APIs, and web applications, with more than 10 years of professional experience.",
  keywords: ["application developer", "backend systems", "API development", "web applications"],
  authors: [{ name: "Gustafa Bayu" }],
  openGraph: {
    title: "Gustafa Bayu | Application Developer",
    description:
      "Gustafa Bayu is an application developer focused on backend systems, APIs, and web applications, with more than 10 years of professional experience.",
    url: "https://gustafabayu.github.io/",
    siteName: "Gustafa Bayu",
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f2ec",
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
