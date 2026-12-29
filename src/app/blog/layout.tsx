import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat, Playfair_Display, Open_Sans } from "next/font/google";
import { Suspense } from "react";
import { SiteFooter } from "@/components/Blog/SiteFooter";
import { SiteHeader, SiteHeaderFallback } from "@/components/Blog/SiteHeader";
import { ThemeProvider } from "@/components/ThemeProvider";
import { MicrosoftClarity } from "@/components/MicrosoftClarity";
import "./globals.css";
import { Background } from "@/components/Background";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Blog",
    template: "%s · Blog",
  },
  description: "Personal blog powered by Payload CMS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} ${openSans.variable} ${montserrat.variable} min-h-full flex flex-col overflow-x-clip bg-background text-foreground antialiased`}
      >
        <MicrosoftClarity projectId={process.env.PROJECT_ID} />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Background/>
          <Suspense fallback={<SiteHeaderFallback />}>
            <SiteHeader />
          </Suspense>
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
