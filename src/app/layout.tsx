import { Inter, Inter_Tight, Geist } from "next/font/google";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const display = Inter_Tight({ subsets: ["latin"], variable: "--font-display" });

export const metadata = { title: "Velnoir" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn(body.variable, display.variable, "font-sans", geist.variable)}>
      <body className="font-sans antialiased">
        <SmoothScroll />
        <Header />
        {children}
      </body>
    </html>
  );
}