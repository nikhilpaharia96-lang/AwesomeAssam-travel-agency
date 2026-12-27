import AppNav from "@/components/app-nav";
import type { Metadata } from "next";
import { Syne, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/lib/lenis-provider";
import { ToastProvider } from "@/components/ui/toast";
import Preloader from "@/components/preloader";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
});

const title = "Assam Travel Agency | Explore Assam & Northeast India";
const description =
  "Explore Assam with Assam Travel Agency: authentic Assamese culture, wildlife, tea gardens, rivers, mountains and heritage across Northeast India.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Assam Travel Agency",
  openGraph: {
    title,
    description,
    siteName: "Assam Travel Agency",
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${syne.variable} ${spaceGrotesk.variable} font-body antialiased bg-bg-primary text-text-primary`}
      >
        <ToastProvider>
          <Preloader>
            <SmoothScrollProvider>
              {children}
              <div className="h-20 md:hidden" />
              <AppNav />
            </SmoothScrollProvider>
          </Preloader>
        </ToastProvider>
      </body>
    </html>
  );
}
