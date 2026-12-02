import type { Metadata } from "next";
import { IBM_Plex_Mono, Red_Hat_Display } from "next/font/google";
import "./globals.css";

const redHat = Red_Hat_Display({
  variable: "--font-red-hat",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "RoofX — Roofing OS & CRM for Roofing Contractors",
  description:
    "Run roofing jobs from first lead to final invoice, with your team, customers, and field work connected in one CRM.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${redHat.variable} ${plexMono.variable} h-full scroll-smooth antialiased`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if (location.pathname === "/") { history.scrollRestoration = "manual"; addEventListener("pageshow", () => requestAnimationFrame(() => requestAnimationFrame(() => scrollTo(0, 0))), { once: true }); }`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
