import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nguyễn Duy Hiếu | AI Engineer Portfolio",
  description:
    "Portfolio of Nguyễn Duy Hiếu, AI Engineer focused on machine learning, computer vision, data analysis, and AI product interfaces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
