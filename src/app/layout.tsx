import type { Metadata } from "next";
import {
  Cinzel,
  Cinzel_Decorative,
  Plus_Jakarta_Sans,
  Newsreader,
  IBM_Plex_Mono,
  El_Messiri,
  Averia_Serif_Libre,
  Spirax,
  Rye,
  IM_Fell_English,
  Special_Elite,
  Jolly_Lodger,
  Cormorant_Garamond,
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

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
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

const elMessiri = El_Messiri({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-marcellus",
});

const averiaSerif = Averia_Serif_Libre({
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-averia",
});

const spirax = Spirax({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-spirax",
});

const rye = Rye({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-rye",
});

const imFell = IM_Fell_English({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-im-fell",
});

const specialElite = Special_Elite({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-special-elite",
});

const jollyLodger = Jolly_Lodger({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-jolly-lodger",
});

const cormorant = Cormorant_Garamond({
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Madhavan - Designer",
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
      className={`${cinzel.variable} ${cinzelDeco.variable} ${plusJakarta.variable} ${newsreader.variable} ${plexMono.variable} ${elMessiri.variable} ${averiaSerif.variable} ${spirax.variable} ${rye.variable} ${imFell.variable} ${specialElite.variable} ${jollyLodger.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <LightboxProvider>{children}</LightboxProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
