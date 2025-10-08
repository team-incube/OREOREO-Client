import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Noease",
  description: "층간소음에 고통 받는 사람들을 위한 어플입니다",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
