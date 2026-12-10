import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Leo Kariuki - Data Scientist | Data Analyst | AI Researcher",
    template: "%s | Leo Kariuki",
  },
  description: "I explore how data, machine learning and artificial intelligence can be applied to solve real-world problems. My work spans predictive analytics, AI research, model evaluation and digital automation.",
  keywords: ["Data Science", "Machine Learning", "AI Research", "Data Analysis", "Predictive Analytics", "AI Automation", "Digital Transformation"],
  authors: [{ name: "Leo Kariuki" }],
  creator: "Leo Kariuki",
  publisher: "Leo Kariuki",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://leokariuki.com",
    siteName: "Leo Kariuki",
    title: "Leo Kariuki - Data Scientist | Data Analyst | AI Researcher",
    description: "I explore how data, machine learning and artificial intelligence can be applied to solve real-world problems.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Leo Kariuki - Data Scientist | Data Analyst | AI Researcher",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Leo Kariuki - Data Scientist | Data Analyst | AI Researcher",
    description: "I explore how data, machine learning and artificial intelligence can be applied to solve real-world problems.",
    images: ["/images/og-image.jpg"],
    creator: "@leokariuki",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0C0B",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}