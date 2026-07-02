import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans"
});

export const metadata: Metadata = {
  title: "Cit ONE | Consultores en IT",
  description:
    "Cit ONE integra automatización RPA + IA, servicios de IT y ciberseguridad en una sola plataforma de Consultores en IT."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="es" className={dmSans.variable}>
      <body className={dmSans.className}>
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.__citInlineLoader=true;(function(){var s=document.createElement('script');s.src='/interactions.js?v=5';s.defer=true;document.head.appendChild(s);})();"
          }}
        />
      </body>
    </html>
  );
}
