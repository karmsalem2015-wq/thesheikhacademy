import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { BlogMenuProvider } from "./mega-links";
import { articleGroups } from "./catalog";
import { articles } from "./articles";
import ScrollMotion from "./scroll-motion";

const body = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--manrope",
});
const display = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/eb-garamond/files/eb-garamond-latin-wght-normal.woff2", weight: "400 800" },
    { path: "../node_modules/@fontsource-variable/eb-garamond/files/eb-garamond-latin-wght-italic.woff2", weight: "400 800", style: "italic" },
  ],
  variable: "--garamond",
});

const allowIndexing = process.env.NODE_ENV === "production" && process.env.ALLOW_INDEXING === "true";

export const metadata: Metadata = {
  title: "Online Quran, Arabic & Islamic Studies | The Sheikh Academy",
  description: "Learn Quran recitation, Arabic and Islamic studies online with English-speaking teachers. Try two free 30-minute lessons at The Sheikh Academy.",
  robots: { index: allowIndexing, follow: allowIndexing },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={body.variable + " " + display.variable}><body id="top"><ScrollMotion /><BlogMenuProvider value={articleGroups(articles)}>{children}</BlogMenuProvider></body></html>;
}
