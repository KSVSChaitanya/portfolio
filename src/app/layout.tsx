import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Alex Rivera | Senior Full-Stack & AI Engineer Portfolio",
  description: "Modern developer portfolio of Alex Rivera - Senior Full-Stack Software & AI Engineer building high-performance web applications, Next.js solutions, and cloud architectures.",
  keywords: ["Software Engineer", "Full Stack Developer", "Next.js 15", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "AI Engineer"],
  authors: [{ name: "Alex Rivera" }],
  openGraph: {
    title: "Alex Rivera | Senior Full-Stack & AI Engineer",
    description: "Building scalable web architectures, intelligent AI integrations, and responsive cloud applications.",
    url: "https://alexrivera.dev",
    siteName: "Alex Rivera Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} scroll-smooth dark`}>
      <body className="font-sans bg-[#090d16] text-slate-100 antialiased selection:bg-sky-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
