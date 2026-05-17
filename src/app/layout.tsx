import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GloboRate | iOS Edition',
  description: 'Minimalist currency conversion with a familiar touch.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-primary/30">
        {children}
      </body>
    </html>
  );
}
