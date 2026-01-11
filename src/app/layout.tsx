import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google"; // Import standard Inter and Orbitron
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: '--font-orbitron', // Define variable for Tailwind
});

export const metadata: Metadata = {
  title: "Agami GenX | Future of Driving",
  description: "Convert your car to semi-autonomous with Agami GenX AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} ${orbitron.variable} antialiased bg-[#050510]`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
