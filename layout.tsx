import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'M’Bemba Market', description: 'Le commerce du Sénégal à portée de main.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
