export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
      >
        <h1>pages layout</h1>
        {children}
        <footer>page layout footer</footer>
      </body>
    </html>
  );
}
