export const metadata = { title: 'HSBC PDF to Excel', description: 'Convert HSBC PDF to Excel' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
