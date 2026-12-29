import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../../globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { MicrosoftClarity } from "@/components/MicrosoftClarity";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aser Alemu - Portfolio",
  description:
    "Aser - Portfolio | Full-stack Developer | Designer | Automation Engineer | VA Assistant",
  keywords: [
    "Aser Alemu",
    "Portfolio",
    "Full-stack Developer",
    "Designer",
    "Automation Engineer",
    "VA Assistant",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col " suppressHydrationWarning>
        <MicrosoftClarity projectId={process.env.PROJECT_ID} />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          scriptProps={{ async: true }}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
