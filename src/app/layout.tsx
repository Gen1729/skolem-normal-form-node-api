import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'スコーレム標準形変換',
  description: '述語論理式を入力してスコーレム標準形を表示するWebアプリ',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}