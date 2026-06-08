import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const displayFont = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const bodyFont = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const monoFont = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vijayarajan S | Data & AI Engineer",
  description:
    "Modern portfolio for Vijayarajan S, a Data & AI Engineer building real-time data platforms, analytics systems, ETL pipelines, and GenAI applications.",
  keywords: [
    "Vijayarajan S",
    "Data Engineer",
    "AI Engineer",
    "GenAI",
    "Kafka",
    "Power BI",
    "LangChain",
    "Azure OpenAI",
    "Portfolio",
  ],
  authors: [{ name: "Vijayarajan S" }],
  creator: "Vijayarajan S",
  applicationName: "Vijayarajan S Portfolio",
  openGraph: {
    title: "Vijayarajan S | Data & AI Engineer",
    description:
      "Building real-time data platforms, ETL pipelines, analytics systems, and GenAI applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vijayarajan S | Data & AI Engineer",
    description:
      "Building real-time data platforms, ETL pipelines, analytics systems, and GenAI applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
