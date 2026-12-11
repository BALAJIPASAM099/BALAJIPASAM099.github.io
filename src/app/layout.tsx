import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pasam Balaji — AI/ML Developer",
  description:
    "Portfolio of Pasam Balaji, AI/ML Developer at SmartGrow Infotech. Building intelligent applications with Machine Learning, Generative AI, LLMs, and Retrieval-Augmented Generation.",
  keywords: [
    "Pasam Balaji",
    "AI/ML Developer",
    "Machine Learning",
    "Generative AI",
    "RAG",
    "Large Language Models",
    "SmartGrow Infotech",
    "Portfolio",
  ],
  authors: [{ name: "Pasam Balaji" }],
  openGraph: {
    title: "Pasam Balaji — AI/ML Developer",
    description:
      "AI/ML Developer building intelligent applications with Machine Learning, Generative AI, LLMs, and RAG.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0A14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark h-full`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full bg-[#0B0A14] text-white antialiased selection:bg-[#00D4FF]/30 selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
