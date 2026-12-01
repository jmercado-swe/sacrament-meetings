import type { Metadata } from "next";
import { Lora } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

// Site-wide defaults. Pages set their own title, and the template adds " | Sacrament Meeting Planner".
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  ),
  title: {
    default: "Sacrament Meeting Planner",
    template: "%s | Sacrament Meeting Planner",
  },
  description:
    "Plan, view, and print sacrament meeting programs for your ward.",
  openGraph: {
    type: "website",
    siteName: "Sacrament Meeting Planner",
    title: "Sacrament Meeting Planner",
    description:
      "Plan, view, and print sacrament meeting programs for your ward.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sacrament Meeting Planner",
    description:
      "Plan, view, and print sacrament meeting programs for your ward.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${lora.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
