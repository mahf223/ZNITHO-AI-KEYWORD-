import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ),
  title: {
    default: "Znitho Keywords AI - Discover What People Are Searching For",
    template: "%s | Znitho Keywords AI",
  },
  description:
    "Generate search questions, keyword ideas, and content opportunities instantly with Znitho Keywords AI.",
  keywords: [
    "keyword research",
    "AI keywords",
    "SEO tools",
    "AnswerThePublic alternative",
    "content ideas",
    "search intent",
  ],
  openGraph: {
    title: "Znitho Keywords AI",
    description:
      "Discover what people are searching for. Generate search questions, keyword ideas, and content opportunities instantly.",
    type: "website",
    url: "/",
    siteName: "Znitho Keywords AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "Znitho Keywords AI",
    description:
      "Discover what people are searching for. Generate keyword ideas instantly.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
