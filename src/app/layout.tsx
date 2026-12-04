import type { Metadata } from "next";
import {
  Cinzel,
  Cinzel_Decorative,
  Bricolage_Grotesque,
  Newsreader,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import { LightboxProvider } from "@/components/LightboxProvider";
import { ThemeProvider } from "@/components/ThemeProvider";

const cinzel = Cinzel({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-monument",
});

const cinzelDeco = Cinzel_Decorative({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-monument-deco",
});

const bricolage = Bricolage_Grotesque({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
});

const newsreader = Newsreader({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-essay",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "World of Madhavan — Product Designer & Systems Builder",
  description:
    "Interactive monument and product archive of Madhavan Chandran — Clinical Systems (Māvanta), State Agri-Commerce (TNAU), EdTech, Retail POS, and Kural AAC.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cinzel.variable} ${cinzelDeco.variable} ${bricolage.variable} ${newsreader.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <LightboxProvider>{children}</LightboxProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
