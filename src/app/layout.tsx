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
      <body className={`${inter.className} bg-[#FAFAFA] text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
