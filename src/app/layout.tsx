import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "DrumZ",
  description: "A little drum kit simulator: click the pads or play them with your keyboard.",
};

export const viewport: Viewport = {
  themeColor: "royalblue",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
