import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import PlayTimer from "@/components/play/PlayTimer";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "cyrillic"],
  weight: ["600", "800", "900"],
});

export const metadata: Metadata = {
  title: "Maqom Kids — milliy musiqa olami",
  description:
    "Bolalar uchun o‘yinlar orqali o‘zbek milliy cholg‘ulari, xalq kuylari va Shashmaqom olami.",
};

export const viewport: Viewport = {
  themeColor: "#fbf4e6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uz" className={`${nunito.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <PlayTimer />
      </body>
    </html>
  );
}
