import type { Metadata } from "next";
import { poppins } from "./fonts";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Women World Marketing",
  description: "A women world marketing website for women world subscription",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>

      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PSXKSH6GK0"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
           function gtag(){dataLayer.push(arguments);}
           gtag('js', new Date());
           gtag('config', 'G-PSXKSH6GK0');`}
        </Script>
        {children}
      </body>
    </html>
  );
}
