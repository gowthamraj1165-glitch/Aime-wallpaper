import type { Metadata, Viewport } from "next";
import { Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";

const font = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Hanabi Walls · Anime wallpapers in 4K", template: "%s · Hanabi Walls" },
  description: "Browse and download high-resolution anime wallpapers for desktop and phone.",
  openGraph: { title: "Hanabi Walls", description: "High-resolution anime wallpapers, free to download.", type: "website" },
};

export const viewport: Viewport = { themeColor: "#0B0D1A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
