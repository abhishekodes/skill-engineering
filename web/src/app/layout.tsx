import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Skill Engineering | AI-Powered Documentation Architect",
    template: "%s | Skill Engineering"
  },
  description: "Transform complex documentation into intelligent Claude Agent Skills with state-of-the-art AI engineering.",
  metadataBase: new URL('https://chat.renovateapi.com'),
  openGraph: {
    title: "Skill Engineering",
    description: "Transform complex documentation into intelligent Claude Agent Skills.",
    url: "https://chat.renovateapi.com",
    siteName: "Skill Engineering",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Skill Engineering Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skill Engineering",
    description: "Transform complex documentation into intelligent Claude Agent Skills.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
