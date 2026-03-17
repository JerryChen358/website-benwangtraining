import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { ScrollToTop } from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: "Website",
  description: "Main page, Coaching, Programs, Custom programs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-white">
        <ScrollToTop />
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
