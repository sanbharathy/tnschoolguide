import type { Metadata, Viewport } from "next";
import { Noto_Sans_Tamil } from "next/font/google";
import { Footer, Header } from "@/components/Chrome";
import { site } from "@/site.config";
import "./globals.css";

const tamil = Noto_Sans_Tamil({
  subsets: ["tamil", "latin"],
  variable: "--font-tamil",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${site.nameTa} | ${site.nameEn}`, template: `%s | ${site.nameTa}` },
  description: `${site.taglineTa}. ${site.taglineEn}.`,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f0" },
    { media: "(prefers-color-scheme: dark)", color: "#101514" },
  ],
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ta" className={tamil.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip">உள்ளடக்கத்திற்குச் செல் (Skip to content)</a>
        <Header />
        <main id="main" className="wrap">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
