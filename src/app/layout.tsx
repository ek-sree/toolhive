import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: {
    default: "Tool Hive",
    template: "%s · Tool Hive",
  },
  description:
    "Tool Hive — a curated suite of web tools for developers and creators: snippets, generators, utilities, and productivity helpers.",
  keywords: [
    "developer tools",
    "utilities",
    "code snippets",
    "generators",
    "productivity",
    "Tool Hive",
  ],
  authors: [{ name: "Sreehari", url: "https://tool-hive.com" }],
  openGraph: {
    title: "Tool Hive",
    description:
      "A curated suite of web tools for developers and creators: snippets, generators, utilities, and more.",
    url: "https://tool-hive.com",
    siteName: "Tool Hive",
    images: [
      {
        url: "https://tool-hive.com/og.png",
        width: 1200,
        height: 630,
        alt: "Tool Hive — Your Digital Toolbox",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tool Hive",
    description:
      "A curated suite of web tools for developers and creators.",
    images: ["https://tool-hive.com/og.png"],
    creator: "@ToolHive",
  },
  icons: {
  icon: "/favicon.svg",
  shortcut: "/favicon.svg",
  apple: "/favicon.svg",
},
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased bg-main">
      <body className="min-h-full flex flex-col text-white">
        <Navbar/>
        {children}
        <Toaster position="bottom-right" richColors/>
      </body>
    </html>
  );
}