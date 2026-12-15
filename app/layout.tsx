import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";
import "./theme.css";
import Loader from "@/components/Loader";
import Progress from "@/components/Progress";
import Cursor from "@/components/Cursor";
import Aurora from "@/components/Aurora";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-d" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-b" });

export const metadata: Metadata = {
  title: "Amina Binte Irfan | Full Stack & Flutter Developer",
  description: "Portfolio of Amina Binte Irfan: Next.js websites and Flutter apps.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body><Aurora /><Loader /><Progress /><Cursor />{children}</body>
    </html>
  );
}
