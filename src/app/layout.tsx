import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sutton - Your business, remembered.",
  description: "AI business bookkeeper for informal market traders.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} font-sans antialiased bg-paper text-ink`}>
        <div className="flex h-dvh w-full overflow-hidden">
          <Sidebar />
          <main className="flex-1 flex flex-col min-w-0 pb-14 md:pb-0">{children}</main>
        </div>
      </body>
    </html>
  );
}