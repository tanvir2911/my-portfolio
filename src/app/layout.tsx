import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/lib/header";
import { Footer } from "@/lib/footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const SITE_URL = "https://mozammel.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Md. Mozammel Hossain — Backend Engineer, Islamic Core Banking",
    template: "%s · Md. Mozammel Hossain",
  },
  description:
    "Backend engineer building high-throughput, regulated financial systems in Java and Spring Boot — eight production banking modules across six banks, plus agentic AI for core banking operations.",
  keywords: [
    "Java backend engineer",
    "Spring Boot developer",
    "Islamic core banking",
    "fintech engineer Bangladesh",
    "microservices",
    "Kafka",
    "Kubernetes",
    "agentic AI",
    "MCP",
    "RAG",
    "system design",
  ],
  authors: [{ name: "Md. Mozammel Hossain" }],
  creator: "Md. Mozammel Hossain",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Md. Mozammel Hossain — Backend Engineer",
    title:
      "Md. Mozammel Hossain — Backend Engineer, Islamic Core Banking",
    description:
      "Eight production banking modules across six banks. Java, Spring Boot, Kafka, Kubernetes — and the agentic AI that operates them.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Md. Mozammel Hossain — Backend Engineer, Islamic Core Banking",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Mozammel Hossain — Backend Engineer, Islamic Core Banking",
    description:
      "Eight production banking modules across six banks. Java, Spring Boot, Kafka, Kubernetes — and the agentic AI that operates them.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#f1f0eb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
