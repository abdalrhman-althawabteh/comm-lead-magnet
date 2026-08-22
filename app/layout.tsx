import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Cairo } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

// Clean modern grotesque for Latin display + body
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Technical mono for tool pills & small labels
const mono = JetBrains_Mono({
  variable: "--font-mono-tech",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

// Arabic + Latin — used for the whole UI in RTL mode (heavy weights for display)
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  // Absolute base for OG/Twitter images — plan links get pasted into DMs.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.abdthawabteh.com"),
  title: "Leads Alchemy — AI Strategy & Build for Your Business",
  description:
    "We sit with you, map your operations, set an AI strategy, then build the custom tools and agents ourselves — ready in two weeks. Download the free AI guide.",
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: {
    title: "Leads Alchemy — AI Strategy & Build for Your Business",
    description:
      "We design and build AI inside your business — from strategy to launch.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${jakarta.variable} ${mono.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
