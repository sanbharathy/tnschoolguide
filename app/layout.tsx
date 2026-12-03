import type { Metadata, Viewport } from "next";
import { Baloo_Thambi_2, Noto_Sans_Tamil } from "next/font/google";
import { Footer, Header } from "@/components/Chrome";
import { site } from "@/site.config";
import "./globals.css";
import "./play/play.css";

const tamil = Noto_Sans_Tamil({
  subsets: ["tamil", "latin"],
  variable: "--font-tamil",
  display: "swap",
});

const display = Baloo_Thambi_2({
  subsets: ["tamil", "latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${site.nameTa} | ${site.nameEn}`, template: `%s | ${site.nameTa}` },
  description: `${site.taglineTa}. ${site.taglineEn}.`,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff6dd" },
    { media: "(prefers-color-scheme: dark)", color: "#17142b" },
  ],
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;var f=parseFloat(localStorage.getItem("tnsg:fs"));if(f>1&&f<1.5)document.documentElement.style.setProperty("--fs",f)}catch(e){}document.documentElement.classList.add("js")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ta" className={`${tamil.variable} ${display.variable}`} suppressHydrationWarning>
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
