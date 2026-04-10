// src/app/layout.tsx
import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
// import ReduxProvider from '@/src/store/ReduxProvider';
import Header from '@/ui/components/header/header';
import './globals.css';

const roboto = Roboto({
  weight: ['400', '500', '700'],
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Cat Pinterest',
  description: 'Просмотр и сохранение любимых котиков',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={roboto.className}>
      <body>
        {/* <ReduxProvider> */}
          <Header /> 
          <main className="container">
            {children}
          </main>
        {/* </ReduxProvider> */}
      </body>
    </html>
  );
}