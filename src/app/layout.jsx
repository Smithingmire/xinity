import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { AuthProvider } from "@/components/AuthProvider";
import { AuthModal } from "@/components/AuthModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "WEB X CHALLENGE | Xinity Hackathon",
  description: "Official Xinity Hackathon Community webpage for WebX Challenge",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#050810] text-white relative selection:bg-[#B66DFF]/30">
        <AuthProvider>
          <AnimatedBackground />
          {children}
          <AuthModal />
        </AuthProvider>
      </body>
    </html>
  );
}
