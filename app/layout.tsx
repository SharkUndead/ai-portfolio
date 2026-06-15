import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nguyễn Duy Hiếu | Portfolio AI Engineer",
  description:
    "Portfolio của Nguyễn Duy Hiếu, AI Engineer tập trung vào machine learning, computer vision, phân tích dữ liệu và giao diện sản phẩm AI.",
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
