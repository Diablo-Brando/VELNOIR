import { Archivo } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata = { title: "Velnoir" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="font-sans antialiased">
        <SmoothScroll />
        <header className="fixed inset-x-0 top-0 z-20 flex justify-between px-6 py-5 text-white mix-blend-difference">
          <a href="#" className="text-xl font-black font-stretch-expanded">VELNOIR</a>
          <a href="#shop">Shop</a>
        </header>
        {children}
      </body>
    </html>
  );
}