import { Geist, Geist_Mono , Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-satoshi", 
  display: "swap",
});

export const metadata = {
  title: "Hackin Registration Platform - CSE",
  description: "CSE Hackin Registration Platform",
  icons: {
    icon: "/LOGO%203D.svg",
    shortcut: "/LOGO%203D.svg",
    apple: "/LOGO%203D.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
