import { Inter, Geist, Anton } from "next/font/google";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import ProtectImages from "@/components/ProtectImages";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});
const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata = { title: "Velnoir" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn(body.variable, display.variable, "font-sans", geist.variable)}>
      <body className="font-sans antialiased">
        <ProtectImages />
        <SmoothScroll />
        <Header />
        {children}
      </body>
    </html>
  );
}