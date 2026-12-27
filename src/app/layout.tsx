// Root layout: declares the document shell, metadata, the pre-paint theme/role boot script and global styles.
// html carries data-theme and data-role so the palette is correct before React hydrates.
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { uiCopy } from '../copy/uiCopy';
import { bootScript } from '../theme/bootScript';
import './globals.css';
import '../styles/tokens.css';
import '../styles/cv.css';

export const metadata: Metadata = {
  title: uiCopy.metadata.title,
  description: uiCopy.metadata.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" data-role="research" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
