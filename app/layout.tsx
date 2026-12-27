import "@fontsource/syne/400.css";
import "@fontsource/syne/500.css";
import "@fontsource/syne/600.css";
import "@fontsource/syne/700.css";
import "@fontsource/syne/800.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/playfair-display/500-italic.css";
import "@fontsource/playfair-display/600-italic.css";
import AppNav from "@/components/app-nav";
import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "@/lib/lenis-provider";
import { ToastProvider } from "@/components/ui/toast";
import Preloader from "@/components/preloader";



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
        className={`font-body antialiased bg-bg-primary text-text-primary`}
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
