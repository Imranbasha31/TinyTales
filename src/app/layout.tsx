import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | TinyTales",
    default: "TinyTales – Little Things, Big Smiles!",
  },
  description:
    "A little world of happiness, imagination and discovery. Premium kids & baby online store – toys, clothing, books, baby essentials and gifts.",
  keywords: [
    "kids store",
    "baby store",
    "children's toys",
    "kids clothing",
    "storybooks",
    "baby essentials",
    "TinyTales",
    "premium kids shopping",
  ],
  authors: [{ name: "TinyTales" }],
  openGraph: {
    title: "TinyTales – Little Things, Big Smiles!",
    description:
      "Discover thoughtfully selected toys, adorable outfits, beautiful books and everyday essentials for your little ones.",
    type: "website",
    locale: "en_IN",
    siteName: "TinyTales",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-text-body bg-background">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}