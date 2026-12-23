import { Commissioner, Newsreader, Space_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import "./globals.css";

const body = Commissioner({ subsets: ["latin"], variable: "--font-body" });
const display = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-display" });
const label = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-label" });

export const metadata = { title: "Velnoir" };


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${label.variable}`}>
      <body className="font-sans antialiased">
        <SmoothScroll />
        <Header />
        {children}
      </body>
    </html>
  );
}