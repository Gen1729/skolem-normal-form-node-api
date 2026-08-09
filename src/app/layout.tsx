import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'スコーレム標準形変換',
  description: '述語論理式を入力してスコーレム標準形を表示するWebアプリ',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        {/* KaTeX CSS と フォントを CDN から一括読み込み */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}