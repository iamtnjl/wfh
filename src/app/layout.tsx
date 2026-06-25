import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ঘরে বসে কাজ",
  description: "বাংলা ভাষায় ওয়ার্ক-ফ্রম-হোম শুরু করার ল্যান্ডিং পেজ।",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
