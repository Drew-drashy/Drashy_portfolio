import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Drashy Sesodia — Full-Stack Developer",
  description:
    "Full-stack developer building mobile apps, APIs, and voice systems. React Native, Django, Kotlin, Next.js.",
  openGraph: {
    title: "Drashy Sesodia — Full-Stack Developer",
    description:
      "Full-stack developer building mobile apps, APIs, and voice systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#FAFAFA] text-gray-900 antialiased relative overflow-x-hidden`}>
        {/* Global gradient blobs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
          <div
            className="blob"
            style={{
              width: 600,
              height: 600,
              background: "rgba(99,102,241,0.12)",
              top: "-10%",
              left: "60%",
              animationDuration: "18s",
            }}
          />
          <div
            className="blob"
            style={{
              width: 500,
              height: 500,
              background: "rgba(139,92,246,0.1)",
              top: "40%",
              left: "-10%",
              animationDuration: "22s",
              animationDelay: "-6s",
            }}
          />
          <div
            className="blob"
            style={{
              width: 400,
              height: 400,
              background: "rgba(6,182,212,0.08)",
              top: "70%",
              left: "70%",
              animationDuration: "26s",
              animationDelay: "-12s",
            }}
          />
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          {children}
        </div>
      </body>
    </html>
  );
}
