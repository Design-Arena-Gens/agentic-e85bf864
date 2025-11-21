import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Hurghada 5? ? Best Beach & Live Reef',
  description: 'Newest 5-star pick in Hurghada with pristine beach and live coral reef access, plus expert alternatives.',
  metadataBase: new URL('https://agentic-e85bf864.vercel.app')
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
