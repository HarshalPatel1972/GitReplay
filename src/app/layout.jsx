import './globals.css';
export const metadata = {
  title: 'GitReplay — Every version of your website',
  description:
    'Browse your GitHub repository commit history and ' +
    'preview your website at any version. One click away.',
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}