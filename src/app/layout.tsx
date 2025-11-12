import type { Metadata } from "next";
import localFont from "next/font/local";
import { JotaiProvider } from "@/components/providers/JotaiProvider";

import "./globals.css";

const aeonik = localFont({
  src: [
    {
      path: "../../public/font/AeonikTRIAL-Thin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/font/AeonikTRIAL-Air.otf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/font/AeonikTRIAL-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/font/AeonikTRIAL-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/font/AeonikTRIAL-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/font/AeonikTRIAL-SemiBold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/font/AeonikTRIAL-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/font/AeonikTRIAL-Black.otf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-aeonik",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
  preload: true,
});

export const metadata: Metadata = {
  title: "Selly - Launch Your Store in Minutes",
  description:
    "We'll guide you through setting up your first listings, choosing your dashboard tools, and getting ready to sell",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' className='dark'>
      <body className={`${aeonik.variable} font-aeonik`}>
        <JotaiProvider>{children}</JotaiProvider>
      </body>
    </html>
  );
}
