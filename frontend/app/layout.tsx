import type { Metadata } from "next";
import { Fraunces, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { clinicConfig } from "@/lib/clinic-config";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(clinicConfig.siteUrl),
  title: {
    default: `${clinicConfig.brandName} | Online & In-Clinic Physical Therapy`,
    template: `%s | ${clinicConfig.brandName}`,
  },
  description:
    `Book online or in-clinic physiotherapy sessions with ${clinicConfig.brandName}. Specialists in back pain, neck pain, sports injury recovery and post-surgery rehabilitation.`,
  keywords: [
    "physiotherapy",
    "physical therapy",
    "back pain treatment",
    "sports injury recovery",
    "post surgery rehabilitation",
    "online physiotherapy consultation",
  ],
  openGraph: {
    title: clinicConfig.brandName,
    description:
      "Premium physiotherapy care — book an online or offline consultation in minutes.",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fraunces.variable} ${manrope.variable} ${plexMono.variable} font-body`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
