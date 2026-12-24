import { Inter, Inter_Tight, Geist } from "next/font/google";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";
import { cn } from "@/lib/utils";
import Lightfall from "@/components/Lightfall";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const display = Inter_Tight({ subsets: ["latin"], variable: "--font-display" });

export const metadata = { title: "Velnoir" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn(body.variable, display.variable, "font-sans", geist.variable)}>
      <body className="font-sans antialiased">
        <SmoothScroll />
        <div className="pointer-events-none absolute inset-0 z-0">
          <Lightfall
            colors={["#a855f7"]}
            backgroundColor="#7c3aed"
            speed={0.3}
            streakCount={2}
            streakWidth={0.8}
            twinkle={1}
            backgroundGlow={0.1}
            headGlow={0.6}
            bloom={0.35}
            mouseInteraction={false}
            holdToWarp
            intro
            streakLength={1}
            density={0.6}
            glow={1}
            depth={0.5}
            zoom={3}
            mouseStrength={0.4}
            mouseRadius={0.4}
            lens={0.3}
            fade={0}
            lightMode={false}
          />
        </div>
        <Header />
        {children}
      </body>
    </html>
  );
}