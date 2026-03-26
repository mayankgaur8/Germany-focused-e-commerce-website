export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" translate="no" className="notranslate" suppressHydrationWarning>
      <head>
        <meta name="google" content="notranslate" />
      </head>
      <body className="notranslate" suppressHydrationWarning>{children}</body>
    </html>
  );
}
